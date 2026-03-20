import { useState } from 'react';
import { User, Globe, Bell, Check } from 'lucide-react';
import Header from '../components/layout/Header';
import Card, { CardHeader } from '../components/common/Card';
import Button from '../components/common/Button';
import Toggle from '../components/common/Toggle';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { language, setLanguage, t } = useLanguage();
  const { user } = useAuth();
  const [notifications, setNotifications] = useState({
    alerts: true,
    energy: true,
    security: true,
    updates: false,
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <Header title={t.settings.title} />

      <div className="p-8 max-w-3xl">
        {/* Profile */}
        <Card className="mb-6">
          <CardHeader title={t.settings.profile} />
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-gray-500" />
            </div>
            <div>
              <h3 className="font-semibold text-black text-lg">{user?.name}</h3>
              <p className="text-gray-500">{user?.email}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom
              </label>
              <input
                type="text"
                defaultValue={user?.name}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                defaultValue={user?.email}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              />
            </div>
          </div>
        </Card>

        {/* Language */}
        <Card className="mb-6">
          <CardHeader title={t.settings.language} />
          <div className="flex items-center gap-4">
            <Globe className="w-5 h-5 text-gray-400" />
            <div className="flex gap-2">
              <button
                onClick={() => setLanguage('fr')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  language === 'fr'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t.settings.french}
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  language === 'en'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {t.settings.english}
              </button>
            </div>
          </div>
        </Card>

        {/* Notifications */}
        <Card className="mb-6">
          <CardHeader title={t.settings.notifications} />
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Alertes capteurs</span>
              </div>
              <Toggle
                isOn={notifications.alerts}
                onToggle={() =>
                  setNotifications((prev) => ({ ...prev, alerts: !prev.alerts }))
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Rapports énergie</span>
              </div>
              <Toggle
                isOn={notifications.energy}
                onToggle={() =>
                  setNotifications((prev) => ({ ...prev, energy: !prev.energy }))
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Alertes sécurité</span>
              </div>
              <Toggle
                isOn={notifications.security}
                onToggle={() =>
                  setNotifications((prev) => ({ ...prev, security: !prev.security }))
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-gray-400" />
                <span className="text-gray-700">Mises à jour système</span>
              </div>
              <Toggle
                isOn={notifications.updates}
                onToggle={() =>
                  setNotifications((prev) => ({ ...prev, updates: !prev.updates }))
                }
              />
            </div>
          </div>
        </Card>

        {/* Save Button */}
        <div className="flex items-center gap-4">
          <Button onClick={handleSave}>
            {t.settings.save}
          </Button>
          {saved && (
            <div className="flex items-center gap-2 text-success">
              <Check className="w-5 h-5" />
              <span>{t.settings.saved}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
