import { AlertTriangle, Info, AlertCircle } from 'lucide-react';
import { Alert } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface AlertsListProps {
  alerts: Alert[];
  onMarkRead?: (id: string) => void;
}

export default function AlertsList({ alerts, onMarkRead }: AlertsListProps) {
  const { t } = useLanguage();

  const icons = {
    warning: AlertTriangle,
    danger: AlertCircle,
    info: Info,
  };

  const colors = {
    warning: 'text-warning bg-yellow-100',
    danger: 'text-danger bg-red-100',
    info: 'text-primary bg-blue-100',
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (minutes < 1) return t.time.justNow;
    if (minutes < 60) return t.time.minutesAgo.replace('{n}', String(minutes));
    if (hours < 24) return t.time.hoursAgo.replace('{n}', String(hours));
    return t.time.yesterday;
  };

  if (alerts.length === 0) {
    return (
      <p className="text-gray-500 text-center py-4">{t.dashboard.noAlerts}</p>
    );
  }

  return (
    <div className="space-y-3">
      {alerts.slice(0, 5).map((alert) => {
        const Icon = icons[alert.type];
        return (
          <div
            key={alert.id}
            className={`flex items-start gap-3 p-3 rounded-lg ${
              alert.isRead ? 'bg-gray-50' : 'bg-white border border-gray-200'
            }`}
            onClick={() => onMarkRead?.(alert.id)}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${colors[alert.type]}`}
            >
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-black text-sm">{alert.title}</p>
              <p className="text-gray-500 text-sm truncate">{alert.message}</p>
              <p className="text-gray-400 text-xs mt-1">
                {formatTime(alert.timestamp)}
              </p>
            </div>
            {!alert.isRead && (
              <span className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2" />
            )}
          </div>
        );
      })}
    </div>
  );
}
