import { Power } from 'lucide-react';
import Card from '../common/Card';
import { useLanguage } from '../../context/LanguageContext';

interface DevicesOverviewProps {
  activeCount: number;
  totalCount: number;
}

export default function DevicesOverview({
  activeCount,
  totalCount,
}: DevicesOverviewProps) {
  const { t } = useLanguage();

  return (
    <Card>
      <div className="flex items-start justify-between">
        <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-green-100 text-success">
          <Power className="w-6 h-6" />
        </div>
        <span className="text-3xl font-bold text-black">
          {activeCount}
          <span className="text-lg font-normal text-gray-500">/{totalCount}</span>
        </span>
      </div>
      <p className="mt-4 text-gray-600 font-medium">{t.dashboard.activeDevices}</p>
    </Card>
  );
}
