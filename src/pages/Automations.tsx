import { Plus } from 'lucide-react';
import Header from '../components/layout/Header';
import AutomationCard from '../components/automations/AutomationCard';
import Button from '../components/common/Button';
import { useLanguage } from '../context/LanguageContext';
import { useSmartHome } from '../context/SmartHomeContext';

export default function Automations() {
  const { t } = useLanguage();
  const { automations, toggleAutomation } = useSmartHome();

  const enabledCount = automations.filter((a) => a.isEnabled).length;

  return (
    <div>
      <Header title={t.automations.title} />

      <div className="p-8">
        {/* Header Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-4">
            <div className="bg-white rounded-lg border border-gray-200 px-4 py-2">
              <span className="text-success font-semibold">{enabledCount}</span>
              <span className="text-gray-500 ml-2">{t.automations.enabled}</span>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 px-4 py-2">
              <span className="text-gray-500 font-semibold">
                {automations.length - enabledCount}
              </span>
              <span className="text-gray-500 ml-2">{t.automations.disabled}</span>
            </div>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            {t.automations.addNew}
          </Button>
        </div>

        {/* Automations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {automations.map((automation) => (
            <AutomationCard
              key={automation.id}
              automation={automation}
              onToggle={() => toggleAutomation(automation.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
