import { useState } from 'react';
import {
  Lightbulb,
  Thermometer,
  Plug,
  Fan,
  Tv,
  Speaker,
  Blinds,
  Wifi,
  WifiOff,
  ChevronDown,
  ChevronUp,
  Trash2,
  ToggleLeft,
  Cpu,
  Key,
  Copy,
  Check,
  Eye,
  EyeOff,
} from 'lucide-react';
import { Device } from '../../types';
import Card from '../common/Card';
import Toggle from '../common/Toggle';
import StatusBadge from '../common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';

interface DeviceCardProps {
  device: Device;
  onToggle: () => void;
  onDelete?: () => void;
}

export default function DeviceCard({ device, onToggle, onDelete }: DeviceCardProps) {
  const { t } = useLanguage();
  const [showConnectionInfo, setShowConnectionInfo] = useState(false);
  const [showSecretKey, setShowSecretKey] = useState(false);
  const [copied, setCopied] = useState(false);

  const icons = {
    light: Lightbulb,
    thermostat: Thermometer,
    plug: Plug,
    fan: Fan,
    tv: Tv,
    speaker: Speaker,
    blinds: Blinds,
    relay: ToggleLeft,
    sensor_module: Cpu,
    custom: Cpu,
  };

  const Icon = icons[device.type] || Plug;

  const isOnline = device.status === 'online';
  const isOffline = device.status === 'offline';

  const copySecretKey = async () => {
    await navigator.clipboard.writeText(device.secretKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatDate = (date?: Date) => {
    if (!date) return '-';
    return new Date(date).toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusLabel = () => {
    switch (device.status) {
      case 'online':
        return t.devices.online;
      case 'offline':
        return t.devices.offline;
      default:
        return t.devices.unknown;
    }
  };

  return (
    <Card>
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            device.isOn && isOnline
              ? 'bg-primary text-white'
              : isOffline
              ? 'bg-red-100 text-danger'
              : 'bg-gray-100 text-gray-400'
          }`}
        >
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex items-center gap-2">
          {isOnline ? (
            <Wifi className="w-4 h-4 text-success" />
          ) : isOffline ? (
            <WifiOff className="w-4 h-4 text-danger" />
          ) : (
            <WifiOff className="w-4 h-4 text-gray-400" />
          )}
          <Toggle isOn={device.isOn} onToggle={onToggle} disabled={isOffline} />
        </div>
      </div>

      <h3 className="font-semibold text-black mb-1">{device.name}</h3>
      <p className="text-sm text-gray-500 mb-3">
        {t.rooms[device.room as keyof typeof t.rooms] || device.room}
      </p>

      <div className="flex items-center justify-between mb-3">
        <StatusBadge
          status={isOffline ? 'danger' : isOnline ? 'success' : 'neutral'}
          label={getStatusLabel()}
        />
        {device.consumption && device.isOn && isOnline && (
          <span className="text-xs text-gray-500">{device.consumption}W</span>
        )}
      </div>

      {/* Connection Info Toggle */}
      <div className="border-t border-gray-100 pt-3 mt-3">
        <button
          onClick={() => setShowConnectionInfo(!showConnectionInfo)}
          className="w-full flex items-center justify-between text-sm text-gray-600 hover:text-gray-800"
        >
          <div className="flex items-center gap-2">
            <Key className="w-4 h-4" />
            <span>{t.devices.connectionInfo}</span>
          </div>
          {showConnectionInfo ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </button>

        {showConnectionInfo && (
          <div className="mt-3 p-3 bg-gray-50 rounded-lg space-y-3 text-xs">
            {/* Secret Key */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-gray-500">{t.devices.secretKey}:</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setShowSecretKey(!showSecretKey)}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    {showSecretKey ? (
                      <EyeOff className="w-3 h-3 text-gray-500" />
                    ) : (
                      <Eye className="w-3 h-3 text-gray-500" />
                    )}
                  </button>
                  <button
                    onClick={copySecretKey}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    {copied ? (
                      <Check className="w-3 h-3 text-success" />
                    ) : (
                      <Copy className="w-3 h-3 text-gray-500" />
                    )}
                  </button>
                </div>
              </div>
              <code className="block p-2 bg-gray-200 rounded font-mono text-[10px] break-all">
                {showSecretKey ? device.secretKey : '••••••••••••••••••••••••••••••••'}
              </code>
            </div>

            {/* Other Info */}
            <div className="flex items-center justify-between">
              <span className="text-gray-500">{t.devices.ipAddress}:</span>
              <span className="font-medium font-mono">{device.ipAddress || '-'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500">{t.devices.lastSeen}:</span>
              <span className="font-medium">{formatDate(device.lastSeen)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500">{t.devices.createdAt}:</span>
              <span className="font-medium">{formatDate(device.createdAt)}</span>
            </div>
          </div>
        )}
      </div>

      {/* Value slider */}
      {device.value !== undefined && device.isOn && isOnline && (
        <div className="mt-3 pt-3 border-t border-gray-100">
          <input
            type="range"
            min="0"
            max="100"
            value={device.value}
            onChange={() => {}}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <p className="text-xs text-gray-500 mt-1 text-center">{device.value}%</p>
        </div>
      )}

      {/* Delete button */}
      {onDelete && (
        <button
          onClick={onDelete}
          className="mt-3 w-full flex items-center justify-center gap-2 py-2 text-sm text-danger hover:bg-red-50 rounded-lg transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          {t.devices.deleteDevice}
        </button>
      )}
    </Card>
  );
}
