export interface Tank {
  id: string;
  name: string;
  type: 'Double Bottom' | 'Side Tank' | 'Forepeak' | 'After Peak';
  capacity: number;
  current_level_m3: number | null;
  status: 'idle' | 'filling' | 'discharging';
}

export interface Operation {
  id?: string;
  datetime: string;
  type: 'IN' | 'OUT' | 'EXCHANGE';
  tanks: string[];
  volume_m3: number;
  gps?: string;
  depth_m?: number;
  status: 'pending' | 'completed' | 'cancelled';
  notes?: string;
  claude_review?: {
    compliant: boolean;
    notes: string;
    warnings: string[];
  };
}

export interface Vessel {
  name: string;
  version: string;
  imo: string;
  last_operation: string;
  current_port: string;
  current_berth: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp?: string;
}