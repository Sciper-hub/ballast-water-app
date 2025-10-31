import React, { useState } from 'react'
import { Droplets, BarChart3, Settings, MessageSquare, Plus, Trash2 } from 'lucide-react'
import { Tank, Operation, ChatMessage } from './types'
import { vessel, tanks as initialTanks, sampleOperations, getTotalCapacity, getTotalCurrentLevel } from './data'
import { checkComplianceWithClaude, chatWithClaude } from './claudeService'

export default function App() {
  const [tanks, setTanks] = useState<Tank[]>(initialTanks)
  const [operations, setOperations] = useState<Operation[]>(sampleOperations)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'operations' | 'chat'>('dashboard')
  const [apiKey, setApiKey] = useState('')
  const [showApiKeyInput, setShowApiKeyInput] = useState(false)
  const [selectedTank, setSelectedTank] = useState<string | null>(null)
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [chatInput, setChatInput] = useState('')
  const [loading, setLoading] = useState(false)

  // Dashboard Tab Component
  const Dashboard = () => (
    <div className="space-y-6">
      {/* Vessel Info */}
      <div className="bg-gradient-to-r from-ocean-500 to-ocean-600 text-white rounded-lg p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">{vessel.name}</h2>
            <p className="mt-2 opacity-90">IMO: {vessel.imo} | Version: {vessel.version}</p>
            <p className="mt-1 opacity-90">Port: {vessel.current_port} | Berth: {vessel.current_berth}</p>
          </div>
          <Droplets className="w-16 h-16 opacity-20" />
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-ocean-500">
          <p className="text-gray-600 text-sm">Total Tanks</p>
          <p className="text-3xl font-bold text-ocean-600 mt-2">{tanks.length}</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-ocean-500">
          <p className="text-gray-600 text-sm">Total Capacity</p>
          <p className="text-3xl font-bold text-ocean-600 mt-2">{getTotalCapacity(tanks).toFixed(1)} m³</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-ocean-500">
          <p className="text-gray-600 text-sm">Current Level</p>
          <p className="text-3xl font-bold text-ocean-600 mt-2">{getTotalCurrentLevel(tanks).toFixed(1)} m³</p>
        </div>
      </div>

      {/* Tank Grid */}
      <div>
        <h3 className="text-xl font-bold mb-4">Tank Status</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {tanks.map(tank => {
            const percentage = tank.current_level_m3 ? (tank.current_level_m3 / tank.capacity) * 100 : 0
            return (
              <div
                key={tank.id}
                onClick={() => {
                  setSelectedTank(tank.id)
                  setActiveTab('operations')
                }}
                className="bg-white rounded-lg p-3 shadow-md hover:shadow-lg cursor-pointer transition border-2 border-gray-200 hover:border-ocean-500"
              >
                <p className="font-bold text-sm">{tank.id}</p>
                <div className="mt-2 bg-gray-200 rounded-full h-6 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-ocean-400 to-ocean-600 h-full flex items-center justify-center text-white text-xs font-bold transition-all"
                    style={{ width: `${Math.min(percentage, 100)}%` }}
                  >
                    {percentage > 10 && `${percentage.toFixed(0)}%`}
                  </div>
                </div>
                <p className="text-xs text-gray-600 mt-1">{tank.current_level_m3?.toFixed(1) || 0}/{tank.capacity.toFixed(1)}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Recent Operations */}
      <div>
        <h3 className="text-xl font-bold mb-4">Recent Operations</h3>
        <div className="space-y-2">
          {operations.slice(0, 5).map(op => (
            <div key={op.id} className="bg-white rounded-lg p-4 shadow-md flex justify-between items-center">
              <div>
                <p className="font-bold">{op.type} - {op.tanks.join(', ')}</p>
                <p className="text-sm text-gray-600">{op.volume_m3} m³ | {op.datetime}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-bold ${op.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {op.status}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )

  // Operations Tab Component
  const Operations = () => {
    const [newOp, setNewOp] = useState<Partial<Operation>>({
      type: 'IN',
      volume_m3: 0,
      status: 'pending',
      tanks: [],
    })

    const handleAddOperation = async () => {
      if (!newOp.volume_m3 || newOp.tanks?.length === 0) {
        alert('Please fill all fields')
        return
      }

      const operation: Operation = {
        id: `OP_${Date.now()}`,
        datetime: new Date().toISOString(),
        type: newOp.type as 'IN' | 'OUT' | 'EXCHANGE',
        tanks: newOp.tanks as string[],
        volume_m3: newOp.volume_m3 as number,
        status: 'pending',
      }

      // Check compliance if API key is set
      if (apiKey) {
        setLoading(true)
        const review = await checkComplianceWithClaude(apiKey, operation)
        operation.claude_review = review
        setLoading(false)
      }

      setOperations([operation, ...operations])
      setNewOp({ type: 'IN', volume_m3: 0, status: 'pending', tanks: [] })
    }

    return (
      <div className="space-y-6">
        <div className="bg-white rounded-lg p-6 shadow-md">
          <h3 className="text-xl font-bold mb-4">Add New Operation</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold mb-2">Operation Type</label>
              <select
                value={newOp.type}
                onChange={e => setNewOp({ ...newOp, type: e.target.value as 'IN' | 'OUT' | 'EXCHANGE' })}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-ocean-500 outline-none"
              >
                <option value="IN">Ballasting (IN)</option>
                <option value="OUT">De-ballasting (OUT)</option>
                <option value="EXCHANGE">Exchange</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold mb-2">Volume (m³)</label>
              <input
                type="number"
                value={newOp.volume_m3 || 0}
                onChange={e => setNewOp({ ...newOp, volume_m3: parseFloat(e.target.value) })}
                className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-ocean-500 outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-bold mb-2">Select Tanks</label>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-2">
                {tanks.map(tank => (
                  <button
                    key={tank.id}
                    onClick={() => {
                      const isSelected = newOp.tanks?.includes(tank.id)
                      setNewOp({
                        ...newOp,
                        tanks: isSelected
                          ? newOp.tanks?.filter(t => t !== tank.id)
                          : [...(newOp.tanks || []), tank.id],
                      })
                    }}
                    className={`p-2 rounded-lg font-bold text-sm transition ${
                      newOp.tanks?.includes(tank.id)
                        ? 'bg-ocean-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {tank.id}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleAddOperation}
            disabled={loading}
            className="mt-4 w-full bg-ocean-500 text-white font-bold py-2 rounded-lg hover:bg-ocean-600 transition disabled:opacity-50"
          >
            {loading ? 'Checking Compliance...' : 'Add Operation'}
          </button>
        </div>

        {/* Operations List */}
        <div>
          <h3 className="text-xl font-bold mb-4">All Operations</h3>
          <div className="space-y-2">
            {operations.map(op => (
              <div key={op.id} className="bg-white rounded-lg p-4 shadow-md">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-bold">{op.type} - {op.tanks.join(', ')}</p>
                    <p className="text-sm text-gray-600">{op.volume_m3} m³ | {op.datetime}</p>
                    {op.claude_review && (
                      <div className={`mt-2 text-sm p-2 rounded ${op.claude_review.compliant ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {op.claude_review.compliant ? '✅ Compliant' : '⚠️ Review needed'} - {op.claude_review.notes}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => setOperations(operations.filter(o => o.id !== op.id))}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Chat Tab Component
  const Chat = () => {
    const handleSendMessage = async () => {
      if (!chatInput.trim()) return

      if (!apiKey) {
        alert('Please enter your Claude API key first')
        return
      }

      const userMessage: ChatMessage = {
        role: 'user',
        content: chatInput,
        timestamp: new Date().toISOString(),
      }

      setChatMessages([...chatMessages, userMessage])
      setChatInput('')
      setLoading(true)

      const response = await chatWithClaude(apiKey, [...chatMessages, userMessage])

      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response,
        timestamp: new Date().toISOString(),
      }

      setChatMessages(prev => [...prev, assistantMessage])
      setLoading(false)
    }

    return (
      <div className="space-y-4 h-screen flex flex-col">
        {!apiKey && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded">
            <p className="text-yellow-700">Enter your Claude API key to enable AI features</p>
            <input
              type="password"
              placeholder="sk-ant-..."
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
              className="w-full mt-2 p-2 border rounded-lg focus:ring-2 focus:ring-ocean-500 outline-none"
            />
          </div>
        )}

        <div className="flex-1 overflow-y-auto bg-white rounded-lg p-4 space-y-4">
          {chatMessages.length === 0 ? (
            <div className="text-center text-gray-500 py-8">
              <MessageSquare className="w-12 h-12 mx-auto opacity-50 mb-4" />
              <p>Start a conversation about ballast water management...</p>
            </div>
          ) : (
            chatMessages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-xs lg:max-w-md p-3 rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-ocean-500 text-white rounded-br-none'
                      : 'bg-gray-200 text-gray-900 rounded-bl-none'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            ))
          )}
          {loading && <div className="text-center text-gray-500">Thinking...</div>}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={chatInput}
            onChange={e => setChatInput(e.target.value)}
            onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask about ballast management..."
            className="flex-1 border rounded-lg p-3 focus:ring-2 focus:ring-ocean-500 outline-none"
            disabled={!apiKey || loading}
          />
          <button
            onClick={handleSendMessage}
            disabled={!apiKey || loading}
            className="bg-ocean-500 text-white px-4 py-3 rounded-lg hover:bg-ocean-600 transition disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-ocean-900 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Droplets className="w-8 h-8" />
              <h1 className="text-2xl font-bold">Ballast Water Manager</h1>
            </div>
            <button
              onClick={() => setShowApiKeyInput(!showApiKeyInput)}
              className="flex items-center gap-2 bg-ocean-700 hover:bg-ocean-600 px-3 py-2 rounded-lg transition"
            >
              <Settings className="w-5 h-5" />
              {apiKey ? 'API Key Set ✓' : 'Set API Key'}
            </button>
          </div>

          {showApiKeyInput && (
            <div className="mb-4">
              <input
                type="password"
                placeholder="Enter your Claude API key (sk-ant-...)"
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
                className="w-full p-2 rounded-lg text-gray-900"
              />
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-2">
            {(['dashboard', 'operations', 'chat'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg font-bold transition ${
                  activeTab === tab
                    ? 'bg-ocean-500 text-white'
                    : 'text-gray-300 hover:bg-ocean-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'operations' && <Operations />}
        {activeTab === 'chat' && <Chat />}
      </main>

      {/* Footer */}
      <footer className="bg-ocean-900 text-gray-300 py-8 mt-16 text-center">
        <p>Ballast Water Management System v0.1.0</p>
        <p className="text-sm mt-2">IMO BWM Convention Compliant | Powered by Claude AI</p>
      </footer>
    </div>
  )
}
