import { useState, useMemo } from 'react';
import Header from '../components/layout/Header';
import SensorCard from '../components/sensors/SensorCard';
import { useLanguage } from '../context/LanguageContext';
import { useSmartHome } from '../context/SmartHomeContext';

export default function Sensors() {
  const { t } = useLanguage();
  const { sensors } = useSmartHome();
  const [selectedType, setSelectedType] = useState<string>('all');

  const types = useMemo(() => {
    const uniqueTypes = [...new Set(sensors.map((s) => s.type))];
    return ['all', ...uniqueTypes];
  }, [sensors]);

  const filteredSensors = useMemo(() => {
    if (selectedType === 'all') return sensors;
    return sensors.filter((s) => s.type === selectedType);
  }, [sensors, selectedType]);

  const getTypeLabel = (type: string) => {
    if (type === 'all') return t.devices.all;
    return t.sensors[type as keyof typeof t.sensors] || type;
  };

  return (
    <div>
      <Header title={t.sensors.title} />

      <div className="p-8">
        {/* Type Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedType === type
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {getTypeLabel(type)}
            </button>
          ))}
        </div>

        {/* Sensors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSensors.map((sensor) => (
            <SensorCard key={sensor.id} sensor={sensor} />
          ))}
        </div>
      </div>
    </div>
  );
}
