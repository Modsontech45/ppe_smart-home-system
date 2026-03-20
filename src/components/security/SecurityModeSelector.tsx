import { Home, UserX, Moon, ShieldOff } from 'lucide-react';
import { SecurityMode } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface SecurityModeSelectorProps {
  currentMode: SecurityMode;
  onModeChange: (mode: SecurityMode) => void;
}

export default function SecurityModeSelector({
  currentMode,
  onModeChange,
}: SecurityModeSelectorProps) {
  const { t } = useLanguage();

  const modes: { mode: SecurityMode; icon: typeof Home; label: string }[] = [
    { mode: 'home', icon: Home, label: t.security.home },
    { mode: 'away', icon: UserX, label: t.security.away },
    { mode: 'night', icon: Moon, label: t.security.night },
    { mode: 'disarmed', icon: ShieldOff, label: t.security.disarmed },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {modes.map(({ mode, icon: Icon, label }) => (
        <button
          key={mode}
          onClick={() => onModeChange(mode)}
          className={`p-6 rounded-xl border-2 transition-all ${
            currentMode === mode
              ? 'border-primary bg-blue-50'
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <div
            className={`w-12 h-12 rounded-lg flex items-center justify-center mx-auto mb-3 ${
              currentMode === mode
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-500'
            }`}
          >
            <Icon className="w-6 h-6" />
          </div>
          <p
            className={`font-medium text-center ${
              currentMode === mode ? 'text-primary' : 'text-gray-700'
            }`}
          >
            {label}
          </p>
        </button>
      ))}
    </div>
  );
}
