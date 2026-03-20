import {
  Thermometer,
  Droplets,
  Flame,
  Move,
  DoorOpen,
  CloudFog,
  Droplet,
} from 'lucide-react';
import { Sensor } from '../../types';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';

interface SensorCardProps {
  sensor: Sensor;
}

export default function SensorCard({ sensor }: SensorCardProps) {
  const { t } = useLanguage();

  const icons = {
    temperature: Thermometer,
    humidity: Droplets,
    gas: Flame,
    motion: Move,
    door: DoorOpen,
    smoke: CloudFog,
    water: Droplet,
  };

  const colors = {
    temperature: 'text-orange-500 bg-orange-100',
    humidity: 'text-blue-500 bg-blue-100',
    gas: 'text-purple-500 bg-purple-100',
    motion: 'text-green-500 bg-green-100',
    door: 'text-yellow-500 bg-yellow-100',
    smoke: 'text-gray-500 bg-gray-100',
    water: 'text-cyan-500 bg-cyan-100',
  };

  const Icon = icons[sensor.type];

  const getStatus = (): 'normal' | 'warning' | 'danger' => {
    if (sensor.maxThreshold && sensor.value > sensor.maxThreshold) return 'danger';
    if (sensor.minThreshold && sensor.value < sensor.minThreshold) return 'warning';
    if (sensor.type === 'motion' && sensor.value === 1) return 'warning';
    if (sensor.type === 'door' && sensor.value === 1) return 'warning';
    if ((sensor.type === 'smoke' || sensor.type === 'water') && sensor.value === 1)
      return 'danger';
    return 'normal';
  };

  const getStatusLabel = () => {
    const status = getStatus();
    switch (status) {
      case 'danger':
        return t.sensors.danger;
      case 'warning':
        return t.sensors.warning;
      default:
        return t.sensors.normal;
    }
  };

  const formatValue = () => {
    if (sensor.type === 'motion' || sensor.type === 'door') {
      return sensor.value === 1 ? 'Oui' : 'Non';
    }
    if (sensor.type === 'smoke' || sensor.type === 'water') {
      return sensor.value === 1 ? 'Alerte' : 'OK';
    }
    return `${sensor.value}${sensor.unit}`;
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const seconds = Math.floor(diff / 1000);

    if (seconds < 60) return t.time.justNow;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return t.time.minutesAgo.replace('{n}', String(minutes));
    const hours = Math.floor(minutes / 60);
    return t.time.hoursAgo.replace('{n}', String(hours));
  };

  const status = getStatus();

  return (
    <Card>
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center ${colors[sensor.type]}`}
        >
          <Icon className="w-6 h-6" />
        </div>
        <StatusBadge
          status={status === 'normal' ? 'success' : status}
          label={getStatusLabel()}
        />
      </div>

      <h3 className="font-semibold text-black mb-1">{sensor.name}</h3>
      <p className="text-sm text-gray-500 mb-3">
        {t.rooms[sensor.room as keyof typeof t.rooms] || sensor.room}
      </p>

      <div className="flex items-end justify-between">
        <span
          className={`text-2xl font-bold ${
            status === 'danger'
              ? 'text-danger'
              : status === 'warning'
              ? 'text-warning'
              : 'text-black'
          }`}
        >
          {formatValue()}
        </span>
        <span className="text-xs text-gray-400">
          {formatTime(sensor.lastUpdated)}
        </span>
      </div>

      {(sensor.minThreshold || sensor.maxThreshold) && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <div className="flex justify-between text-xs text-gray-500">
            {sensor.minThreshold && <span>Min: {sensor.minThreshold}{sensor.unit}</span>}
            {sensor.maxThreshold && <span>Max: {sensor.maxThreshold}{sensor.unit}</span>}
          </div>
        </div>
      )}
    </Card>
  );
}
