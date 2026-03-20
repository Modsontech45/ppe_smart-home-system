import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Header from '../components/layout/Header';
import Card, { CardHeader } from '../components/common/Card';
import SensorCard from '../components/dashboard/SensorCard';
import DevicesOverview from '../components/dashboard/DevicesOverview';
import AlertsList from '../components/dashboard/AlertsList';
import EnergyChart from '../components/dashboard/EnergyChart';
import CameraPreview from '../components/dashboard/CameraPreview';
import { useLanguage } from '../context/LanguageContext';
import { useSmartHome } from '../context/SmartHomeContext';
import { useAuth } from '../context/AuthContext';
import { mockDailyEnergy, energyStats } from '../data/mockEnergy';

export default function Dashboard() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { devices, sensors, cameras, alerts, markAlertRead } = useSmartHome();

  const temperatureSensor = sensors.find((s) => s.type === 'temperature');
  const humiditySensor = sensors.find((s) => s.type === 'humidity');
  const gasSensor = sensors.find((s) => s.type === 'gas');

  const activeDevices = devices.filter((d) => d.isOn).length;

  const getSensorStatus = (sensor: typeof temperatureSensor) => {
    if (!sensor) return 'normal';
    if (sensor.maxThreshold && sensor.value > sensor.maxThreshold) return 'danger';
    if (sensor.minThreshold && sensor.value < sensor.minThreshold) return 'warning';
    return 'normal';
  };

  return (
    <div>
      <Header title={`${t.dashboard.welcome}, ${user?.name?.split(' ')[0]}!`} />

      <div className="p-8">
        {/* Sensor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {temperatureSensor && (
            <SensorCard
              type="temperature"
              value={Number(temperatureSensor.value.toFixed(1))}
              unit={temperatureSensor.unit}
              label={t.dashboard.temperature}
              status={getSensorStatus(temperatureSensor) as 'normal' | 'warning' | 'danger'}
            />
          )}
          {humiditySensor && (
            <SensorCard
              type="humidity"
              value={Math.round(humiditySensor.value)}
              unit={humiditySensor.unit}
              label={t.dashboard.humidity}
              status={getSensorStatus(humiditySensor) as 'normal' | 'warning' | 'danger'}
            />
          )}
          {gasSensor && (
            <SensorCard
              type="gas"
              value={Math.round(gasSensor.value)}
              unit={gasSensor.unit}
              label={t.dashboard.gasLevel}
              status={getSensorStatus(gasSensor) as 'normal' | 'warning' | 'danger'}
            />
          )}
          <DevicesOverview
            activeCount={activeDevices}
            totalCount={devices.length}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Energy Chart */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader
                title={t.dashboard.energyToday}
                action={
                  <Link
                    to="/energy"
                    className="flex items-center gap-1 text-primary text-sm font-medium hover:underline"
                  >
                    {t.dashboard.viewAll}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                }
              />
              <div className="mb-4">
                <span className="text-2xl font-bold text-black">
                  {energyStats.today.consumption} kWh
                </span>
                <span className="text-gray-500 ml-2">
                  ({energyStats.today.cost.toFixed(2)} €)
                </span>
              </div>
              <EnergyChart data={mockDailyEnergy} />
            </Card>
          </div>

          {/* Alerts */}
          <Card>
            <CardHeader
              title={t.dashboard.recentAlerts}
              action={
                <Link
                  to="/settings"
                  className="text-primary text-sm font-medium hover:underline"
                >
                  {t.dashboard.viewAll}
                </Link>
              }
            />
            <AlertsList alerts={alerts} onMarkRead={markAlertRead} />
          </Card>
        </div>

        {/* Cameras */}
        <div className="mt-6">
          <Card>
            <CardHeader
              title={t.dashboard.cameras}
              action={
                <Link
                  to="/cameras"
                  className="flex items-center gap-1 text-primary text-sm font-medium hover:underline"
                >
                  {t.dashboard.viewAll}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              }
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {cameras.slice(0, 4).map((camera) => (
                <CameraPreview key={camera.id} camera={camera} />
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
