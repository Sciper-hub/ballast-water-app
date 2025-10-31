import { Operation, ChatMessage } from './types'

export async function checkComplianceWithClaude(
  apiKey: string,
  operation: Operation
): Promise<{ compliant: boolean; notes: string; warnings: string[] }> {
  if (!apiKey) {
    return {
      compliant: false,
      notes: 'API key not provided',
      warnings: ['Please enter your Claude API key'],
    }
  }

  const prompt = `You are a maritime ballast water management expert. Check this ballast operation for IMO BWM Convention compliance:

Operation Type: ${operation.type}
Tanks: ${operation.tanks.join(', ')}
Volume: ${operation.volume_m3} m³
Depth: ${operation.depth_m || 'N/A'} meters
GPS: ${operation.gps || 'N/A'}
DateTime: ${operation.datetime}

Please respond ONLY with valid JSON (no markdown, no code blocks):
{
  "compliant": true/false,
  "notes": "Your analysis here",
  "warnings": ["warning1", "warning2"]
}`

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 500,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      return {
        compliant: false,
        notes: `API Error: ${error.error?.message || 'Unknown error'}`,
        warnings: ['Failed to check compliance'],
      }
    }

    const data = await response.json()
    const content = data.content[0].text

    // Try to parse JSON response
    try {
      return JSON.parse(content)
    } catch {
      // If Claude returned markdown-wrapped JSON, try to extract it
      const jsonMatch = content.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0])
      }
      throw new Error('Invalid response format')
    }
  } catch (error) {
    console.error('Claude API Error:', error)
    return {
      compliant: false,
      notes: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      warnings: ['Unable to verify compliance'],
    }
  }
}

export async function chatWithClaude(
  apiKey: string,
  messages: ChatMessage[]
): Promise<string> {
  if (!apiKey) {
    return 'Please provide a valid Claude API key.'
  }

  const conversationMessages = messages.map(msg => ({
    role: msg.role,
    content: msg.content,
  }))

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1000,
        system: `You are an expert maritime ballast water management advisor. You help ship captains and officers with:
- IMO BWM Convention compliance
- Optimal ballast sequences
- Tank configuration strategies
- Operational efficiency
- Port-specific requirements

Be concise, practical, and safety-focused.`,
        messages: conversationMessages,
      }),
    })

    if (!response.ok) {
      const error = await response.json()
      return `Error: ${error.error?.message || 'API request failed'}`
    }

    const data = await response.json()
    return data.content[0].text
  } catch (error) {
    console.error('Claude Chat Error:', error)
    return `Error: ${error instanceof Error ? error.message : 'Failed to get response'}`
  }
}