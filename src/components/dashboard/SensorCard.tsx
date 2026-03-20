import { Thermometer, Droplets, Flame } from 'lucide-react';
import Card from '../common/Card';

interface SensorCardProps {
  type: 'temperature' | 'humidity' | 'gas';
  value: number;
  unit: string;
  label: string;
  status?: 'normal' | 'warning' | 'danger';
}

export default function SensorCard({
  type,
  value,
  unit,
  label,
  status = 'normal',
}: SensorCardProps) {
  const icons = {
    temperature: Thermometer,
    humidity: Droplets,
    gas: Flame,
  };

  const colors = {
    temperature: 'text-orange-500 bg-orange-100',
    humidity: 'text-blue-500 bg-blue-100',
    gas: 'text-purple-500 bg-purple-100',
  };

  const statusColors = {
    normal: 'text-success',
    warning: 'text-warning',
    danger: 'text-danger',
  };

  const Icon = icons[type];

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center ${colors[type]}`}
        >
          <Icon className="w-6 h-6" />
        </div>
        <span className={`text-3xl font-bold ${statusColors[status]}`}>
          {value}
          <span className="text-lg font-normal text-gray-500">{unit}</span>
        </span>
      </div>
      <p className="mt-4 text-gray-600 font-medium">{label}</p>
    </Card>
  );
}
