import { useState } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { Zap, TrendingUp, DollarSign } from 'lucide-react';
import Header from '../components/layout/Header';
import Card, { CardHeader } from '../components/common/Card';
import { useLanguage } from '../context/LanguageContext';
import {
  mockDailyEnergy,
  mockMonthlyEnergy,
  mockDeviceEnergy,
  energyStats,
} from '../data/mockEnergy';

export default function Energy() {
  const { t } = useLanguage();
  const [period, setPeriod] = useState<'daily' | 'monthly'>('daily');

  const chartData = period === 'daily' ? mockDailyEnergy : mockMonthlyEnergy;

  const COLORS = ['#3B82F6', '#22C55E', '#EAB308', '#EF4444', '#8B5CF6', '#EC4899', '#6B7280'];

  return (
    <div>
      <Header title={t.energy.title} />

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-blue-100 text-primary">
                <Zap className="w-6 h-6" />
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-sm">{t.energy.today}</p>
                <p className="text-2xl font-bold text-black">
                  {energyStats.today.consumption} kWh
                </p>
                <p className="text-success text-sm">
                  {energyStats.today.cost.toFixed(2)} €
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-green-100 text-success">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-sm">{t.energy.thisWeek}</p>
                <p className="text-2xl font-bold text-black">
                  {energyStats.week.consumption} kWh
                </p>
                <p className="text-success text-sm">
                  {energyStats.week.cost.toFixed(2)} €
                </p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-yellow-100 text-warning">
                <DollarSign className="w-6 h-6" />
              </div>
              <div className="text-right">
                <p className="text-gray-500 text-sm">{t.energy.thisMonth}</p>
                <p className="text-2xl font-bold text-black">
                  {energyStats.month.consumption} kWh
                </p>
                <p className="text-success text-sm">
                  {energyStats.month.cost.toFixed(2)} €
                </p>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Consumption Chart */}
          <div className="lg:col-span-2">
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-lg text-black">
                  {t.energy.totalConsumption}
                </h3>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPeriod('daily')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      period === 'daily'
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {t.energy.daily}
                  </button>
                  <button
                    onClick={() => setPeriod('monthly')}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                      period === 'monthly'
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {t.energy.monthly}
                  </button>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                  <XAxis
                    dataKey="date"
                    tick={{ fill: '#6B7280', fontSize: 12 }}
                    axisLine={{ stroke: '#E5E7EB' }}
                  />
                  <YAxis
                    tick={{ fill: '#6B7280', fontSize: 12 }}
                    axisLine={{ stroke: '#E5E7EB' }}
                    tickFormatter={(value) => `${value} kWh`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #E5E7EB',
                      borderRadius: '8px',
                    }}
                    formatter={(value: number) => [`${value} kWh`, 'Consommation']}
                  />
                  <Area
                    type="monotone"
                    dataKey="consumption"
                    stroke="#3B82F6"
                    fill="#3B82F6"
                    fillOpacity={0.2}
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </Card>
          </div>

          {/* By Device */}
          <Card>
            <CardHeader title={t.energy.byDevice} />
            <div className="flex justify-center mb-4">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={mockDeviceEnergy}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={2}
                    dataKey="percentage"
                  >
                    {mockDeviceEnergy.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number, _, entry) => [
                      `${value}%`,
                      entry.payload.deviceName,
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {mockDeviceEnergy.map((device, index) => (
                <div key={device.deviceId} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-sm text-gray-700">{device.deviceName}</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    {device.consumption} kWh
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
