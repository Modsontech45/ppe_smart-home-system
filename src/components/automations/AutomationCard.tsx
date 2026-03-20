import { Clock, Thermometer, Zap } from 'lucide-react';
import { Automation } from '../../types';
import Card from '../common/Card';
import Toggle from '../common/Toggle';
import StatusBadge from '../common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';

interface AutomationCardProps {
  automation: Automation;
  onToggle: () => void;
}

export default function AutomationCard({ automation, onToggle }: AutomationCardProps) {
  const { t } = useLanguage();

  const getTriggerIcon = () => {
    switch (automation.trigger.type) {
      case 'time':
        return Clock;
      case 'sensor':
        return Thermometer;
      default:
        return Zap;
    }
  };

  const formatTime = (date?: Date) => {
    if (!date) return t.automations.never;
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (minutes < 1) return t.time.justNow;
    if (minutes < 60) return t.time.minutesAgo.replace('{n}', String(minutes));
    if (hours < 24) return t.time.hoursAgo.replace('{n}', String(hours));
    return t.time.yesterday;
  };

  const TriggerIcon = getTriggerIcon();

  return (
    <Card>
      <div className="flex items-start justify-between mb-4">
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            automation.isEnabled
              ? 'bg-primary text-white'
              : 'bg-gray-100 text-gray-400'
          }`}
        >
          <Zap className="w-6 h-6" />
        </div>
        <Toggle isOn={automation.isEnabled} onToggle={onToggle} />
      </div>

      <h3 className="font-semibold text-black mb-1">{automation.name}</h3>
      <p className="text-sm text-gray-500 mb-4">{automation.description}</p>

      {/* Trigger */}
      <div className="flex items-center gap-2 mb-3">
        <TriggerIcon className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-600">
          {t.automations.trigger}: {automation.trigger.condition}
          {automation.trigger.value && ` (${automation.trigger.value})`}
        </span>
      </div>

      {/* Actions count */}
      <div className="flex items-center gap-2 mb-4">
        <Zap className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-600">
          {automation.actions.length} {t.automations.actions.toLowerCase()}
        </span>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <StatusBadge
          status={automation.isEnabled ? 'success' : 'neutral'}
          label={automation.isEnabled ? t.automations.enabled : t.automations.disabled}
        />
        <span className="text-xs text-gray-500">
          {t.automations.lastTriggered}: {formatTime(automation.lastTriggered)}
        </span>
      </div>
    </Card>
  );
}
