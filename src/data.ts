import { Tank, Operation, Vessel } from './types'

export const vessel: Vessel = {
  name: 'm/v BBC Lisbon',
  version: '6.7.0',
  imo: '9637824',
  last_operation: '2024-10-26',
  current_port: 'Antwerp',
  current_berth: 'No.213',
}

export const tanks: Tank[] = [
  // Forepeak
  { id: 'FPK', name: 'Forepeak', type: 'Forepeak', capacity: 223.837, current_level_m3: 150, status: 'idle' },
  
  // Double Bottom (DB1-DB7)
  { id: 'DB1PS', name: 'No.1 DB Port', type: 'Double Bottom', capacity: 68.312, current_level_m3: 45, status: 'idle' },
  { id: 'DB1SS', name: 'No.1 DB Starboard', type: 'Double Bottom', capacity: 68.312, current_level_m3: 45, status: 'idle' },
  { id: 'DB2PS', name: 'No.2 DB Port', type: 'Double Bottom', capacity: 94.508, current_level_m3: 60, status: 'idle' },
  { id: 'DB2SS', name: 'No.2 DB Starboard', type: 'Double Bottom', capacity: 94.508, current_level_m3: 60, status: 'idle' },
  { id: 'DB3PS', name: 'No.3 DB Port', type: 'Double Bottom', capacity: 122.533, current_level_m3: 80, status: 'idle' },
  { id: 'DB3SS', name: 'No.3 DB Starboard', type: 'Double Bottom', capacity: 122.533, current_level_m3: 80, status: 'idle' },
  { id: 'DB4PS', name: 'No.4 DB Port', type: 'Double Bottom', capacity: 126.482, current_level_m3: 85, status: 'idle' },
  { id: 'DB4SS', name: 'No.4 DB Starboard', type: 'Double Bottom', capacity: 126.482, current_level_m3: 85, status: 'idle' },
  { id: 'DB5PS', name: 'No.5 DB Port', type: 'Double Bottom', capacity: 126.517, current_level_m3: 90, status: 'idle' },
  { id: 'DB5SS', name: 'No.5 DB Starboard', type: 'Double Bottom', capacity: 126.517, current_level_m3: 90, status: 'idle' },
  { id: 'DB6PS', name: 'No.6 DB Port', type: 'Double Bottom', capacity: 180.411, current_level_m3: 120, status: 'idle' },
  { id: 'DB6SS', name: 'No.6 DB Starboard', type: 'Double Bottom', capacity: 180.411, current_level_m3: 120, status: 'idle' },
  { id: 'DB7PS', name: 'No.7 DB Port', type: 'Double Bottom', capacity: 154.59, current_level_m3: 100, status: 'idle' },
  { id: 'DB7SS', name: 'No.7 DB Starboard', type: 'Double Bottom', capacity: 154.59, current_level_m3: 100, status: 'idle' },
  
  // Side Tanks (Side0-Side8)
  { id: 'Side0PS', name: 'Side0 Port', type: 'Side Tank', capacity: 107.499, current_level_m3: 70, status: 'idle' },
  { id: 'Side0SS', name: 'Side0 Starboard', type: 'Side Tank', capacity: 109.51, current_level_m3: 70, status: 'idle' },
  { id: 'Side1PS', name: 'Side1 Port', type: 'Side Tank', capacity: 247.258, current_level_m3: 160, status: 'idle' },
  { id: 'Side1SS', name: 'Side1 Starboard', type: 'Side Tank', capacity: 247.258, current_level_m3: 160, status: 'idle' },
  { id: 'Side2PS', name: 'Side2 Port', type: 'Side Tank', capacity: 119.707, current_level_m3: 80, status: 'idle' },
  { id: 'Side2SS', name: 'Side2 Starboard', type: 'Side Tank', capacity: 119.707, current_level_m3: 80, status: 'idle' },
  { id: 'Side3PS', name: 'Side3 Port', type: 'Side Tank', capacity: 153.363, current_level_m3: 100, status: 'idle' },
  { id: 'Side3SS', name: 'Side3 Starboard', type: 'Side Tank', capacity: 153.363, current_level_m3: 100, status: 'idle' },
  { id: 'Side4PS', name: 'Side4 Port', type: 'Side Tank', capacity: 154.628, current_level_m3: 100, status: 'idle' },
  { id: 'Side4SS', name: 'Side4 Starboard', type: 'Side Tank', capacity: 154.628, current_level_m3: 100, status: 'idle' },
  { id: 'Side5PS', name: 'Side5 Port', type: 'Side Tank', capacity: 154.632, current_level_m3: 100, status: 'idle' },
  { id: 'Side5SS', name: 'Side5 Starboard', type: 'Side Tank', capacity: 154.632, current_level_m3: 100, status: 'idle' },
  { id: 'Side6PS', name: 'Side6 Port', type: 'Side Tank', capacity: 220.856, current_level_m3: 140, status: 'idle' },
  { id: 'Side6SS', name: 'Side6 Starboard', type: 'Side Tank', capacity: 220.856, current_level_m3: 140, status: 'idle' },
  { id: 'Side7PS', name: 'Side7 Port', type: 'Side Tank', capacity: 172.825, current_level_m3: 110, status: 'idle' },
  { id: 'Side7SS', name: 'Side7 Starboard', type: 'Side Tank', capacity: 172.825, current_level_m3: 110, status: 'idle' },
  { id: 'Side8PS', name: 'Side8 Port', type: 'Side Tank', capacity: 120.761, current_level_m3: 80, status: 'idle' },
  { id: 'Side8SS', name: 'Side8 Starboard', type: 'Side Tank', capacity: 120.761, current_level_m3: 80, status: 'idle' },
  
  // After Peak
  { id: 'APKPS', name: 'After Peak Port', type: 'After Peak', capacity: 84.912, current_level_m3: 55, status: 'idle' },
  { id: 'APKSS', name: 'After Peak Starboard', type: 'After Peak', capacity: 77.489, current_level_m3: 50, status: 'idle' },
]

export const sampleOperations: Operation[] = [
  {
    id: 'OP_001',
    datetime: '2024-10-26T12:37:00Z',
    type: 'IN',
    tanks: ['DB1PS', 'DB1SS'],
    volume_m3: 127,
    gps: '59°20.9\'N 022°30.6\'E',
    depth_m: 93,
    status: 'completed',
    notes: 'Ballasting at Port of Hamburg',
  },
  {
    id: 'OP_002',
    datetime: '2024-10-27T08:15:00Z',
    type: 'OUT',
    tanks: ['Side1PS', 'Side1SS'],
    volume_m3: 247,
    gps: '54°25.0\'N 012°30.0\'E',
    depth_m: 18,
    status: 'completed',
    notes: 'De-ballasting before entering shallow waters',
  },
]

export function getTotalCapacity(tanks: Tank[]): number {
  return tanks.reduce((sum, tank) => sum + tank.capacity, 0)
}

export function getTotalCurrentLevel(tanks: Tank[]): number {
  return tanks.reduce((sum, tank) => sum + (tank.current_level_m3 || 0), 0)
}

export function getTankById(tanks: Tank[], id: string): Tank | undefined {
  return tanks.find(tank => tank.id === id)
}