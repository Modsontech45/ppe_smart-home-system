import { EnergyData, DeviceEnergy } from '../types';

export const mockDailyEnergy: EnergyData[] = [
  { date: '00:00', consumption: 0.8, cost: 0.12 },
  { date: '02:00', consumption: 0.6, cost: 0.09 },
  { date: '04:00', consumption: 0.5, cost: 0.08 },
  { date: '06:00', consumption: 0.7, cost: 0.11 },
  { date: '08:00', consumption: 1.5, cost: 0.23 },
  { date: '10:00', consumption: 1.8, cost: 0.27 },
  { date: '12:00', consumption: 2.1, cost: 0.32 },
  { date: '14:00', consumption: 2.3, cost: 0.35 },
  { date: '16:00', consumption: 1.9, cost: 0.29 },
  { date: '18:00', consumption: 2.5, cost: 0.38 },
  { date: '20:00', consumption: 2.8, cost: 0.42 },
  { date: '22:00', consumption: 1.5, cost: 0.23 },
];

export const mockMonthlyEnergy: EnergyData[] = [
  { date: '1', consumption: 28, cost: 4.20 },
  { date: '5', consumption: 32, cost: 4.80 },
  { date: '10', consumption: 25, cost: 3.75 },
  { date: '15', consumption: 30, cost: 4.50 },
  { date: '20', consumption: 35, cost: 5.25 },
  { date: '25', consumption: 29, cost: 4.35 },
  { date: '30', consumption: 31, cost: 4.65 },
];

export const mockDeviceEnergy: DeviceEnergy[] = [
  { deviceId: 'd6', deviceName: 'Climatiseur', consumption: 12.5, percentage: 35 },
  { deviceId: 'd9', deviceName: 'Cafetière', consumption: 4.2, percentage: 12 },
  { deviceId: 'd2', deviceName: 'Télévision', consumption: 3.8, percentage: 11 },
  { deviceId: 'd12', deviceName: 'Ordinateur', consumption: 3.5, percentage: 10 },
  { deviceId: 'd1', deviceName: 'Éclairage', consumption: 5.2, percentage: 15 },
  { deviceId: 'd14', deviceName: 'Outillage', consumption: 2.8, percentage: 8 },
  { deviceId: 'd4', deviceName: 'Autres', consumption: 3.2, percentage: 9 },
];

export const energyStats = {
  today: { consumption: 18.5, cost: 2.78, unit: 'kWh' },
  week: { consumption: 125.3, cost: 18.80, unit: 'kWh' },
  month: { consumption: 485.7, cost: 72.86, unit: 'kWh' },
};
