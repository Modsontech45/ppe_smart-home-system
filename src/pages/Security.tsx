import { Shield, AlertTriangle } from 'lucide-react';
import Header from '../components/layout/Header';
import Card, { CardHeader } from '../components/common/Card';
import SecurityModeSelector from '../components/security/SecurityModeSelector';
import DoorStatus from '../components/security/DoorStatus';
import { useLanguage } from '../context/LanguageContext';
import { useSmartHome } from '../context/SmartHomeContext';

export default function Security() {
  const { t } = useLanguage();
  const { security, setSecurityMode } = useSmartHome();

  return (
    <div>
      <Header title={t.security.title} />

      <div className="p-8">
        {/* Alarm Status */}
        {security.isAlarmTriggered && (
          <div className="mb-6 p-4 bg-red-50 border border-danger rounded-xl flex items-center gap-4">
            <div className="w-12 h-12 bg-danger rounded-full flex items-center justify-center animate-pulse">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-danger text-lg">
                {t.security.alarmTriggered}
              </h3>
              <p className="text-danger text-sm">
                Vérifiez immédiatement votre domicile
              </p>
            </div>
          </div>
        )}

        {/* Security Mode */}
        <Card className="mb-6">
          <CardHeader title={t.security.mode} />
          <SecurityModeSelector
            currentMode={security.mode}
            onModeChange={setSecurityMode}
          />
        </Card>

        {/* Current Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <Card>
            <div className="flex items-center gap-4">
              <div
                className={`w-16 h-16 rounded-xl flex items-center justify-center ${
                  security.mode === 'disarmed'
                    ? 'bg-gray-100 text-gray-500'
                    : 'bg-green-100 text-success'
                }`}
              >
                <Shield className="w-8 h-8" />
              </div>
              <div>
                <p className="text-gray-500 text-sm">{t.security.alarm}</p>
                <p
                  className={`text-xl font-bold ${
                    security.mode === 'disarmed' ? 'text-gray-500' : 'text-success'
                  }`}
                >
                  {security.mode === 'disarmed'
                    ? t.security.disarmed
                    : t.security[security.mode]}
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl flex items-center justify-center bg-blue-100 text-primary">
                <span className="text-2xl font-bold">{security.doors.length}</span>
              </div>
              <div>
                <p className="text-gray-500 text-sm">{t.security.doors}</p>
                <p className="text-xl font-bold text-black">
                  {security.doors.filter((d) => d.isLocked).length}{' '}
                  {t.security.locked.toLowerCase()}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Doors List */}
        <Card>
          <CardHeader title={t.security.doors} />
          <div className="space-y-4">
            {security.doors.map((door) => (
              <DoorStatus key={door.id} door={door} />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
