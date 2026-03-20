export type Language = 'fr' | 'en';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'admin' | 'user';
  apiKey: string;
  apiKeyCreatedAt: Date;
}

export type ConnectionStatus = 'online' | 'offline' | 'unknown';

export interface Device {
  id: string;
  name: string;
  type: 'light' | 'thermostat' | 'plug' | 'fan' | 'tv' | 'speaker' | 'blinds' | 'relay' | 'sensor_module' | 'custom';
  room: string;
  isOn: boolean;
  value?: number;
  consumption?: number;
  secretKey: string;
  status: ConnectionStatus;
  lastSeen?: Date;
  ipAddress?: string;
  createdAt: Date;
}

export interface Sensor {
  id: string;
  name: string;
  type: 'temperature' | 'humidity' | 'gas' | 'motion' | 'door' | 'smoke' | 'water';
  room: string;
  value: number;
  unit: string;
  minThreshold?: number;
  maxThreshold?: number;
  lastUpdated: Date;
}

export interface Camera {
  id: string;
  name: string;
  room: string;
  isOnline: boolean;
  hasMotion: boolean;
  streamUrl?: string;
  lastMotion?: Date;
}

export interface Automation {
  id: string;
  name: string;
  description: string;
  trigger: AutomationTrigger;
  actions: AutomationAction[];
  isEnabled: boolean;
  lastTriggered?: Date;
}

export interface AutomationTrigger {
  type: 'time' | 'sensor' | 'device' | 'manual';
  condition: string;
  value?: string | number;
}

export interface AutomationAction {
  deviceId: string;
  action: 'turnOn' | 'turnOff' | 'setValue';
  value?: number;
}

export interface Alert {
  id: string;
  type: 'warning' | 'danger' | 'info';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  sensorId?: string;
}

export type SecurityMode = 'home' | 'away' | 'night' | 'disarmed';

export interface SecurityState {
  mode: SecurityMode;
  isAlarmTriggered: boolean;
  doors: DoorStatus[];
}

export interface DoorStatus {
  id: string;
  name: string;
  isLocked: boolean;
  isOpen: boolean;
}

export interface Microcontroller {
  id: string;
  name: string;
  type: 'esp32' | 'esp8266' | 'raspberry_pi' | 'arduino_wifi' | 'other';
  ipAddress: string;
  macAddress: string;
  wifiSSID: string;
  signalStrength: number;
  status: 'connected' | 'disconnected';
  firmwareVersion: string;
  lastSeen: Date;
  userId: string;
}

export interface EnergyData {
  date: string;
  consumption: number;
  cost: number;
}

export interface DeviceEnergy {
  deviceId: string;
  deviceName: string;
  consumption: number;
  percentage: number;
}

// Utility function to generate keys
export function generateApiKey(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const segments = [8, 4, 4, 4, 12];
  return segments
    .map(len => Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join(''))
    .join('-');
}

export function generateDeviceSecretKey(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return 'dev_' + Array.from({ length: 32 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}
