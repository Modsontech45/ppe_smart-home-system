import { DoorOpen, DoorClosed, Lock, Unlock } from 'lucide-react';
import { DoorStatus as DoorStatusType } from '../../types';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';

interface DoorStatusProps {
  door: DoorStatusType;
}

export default function DoorStatus({ door }: DoorStatusProps) {
  const { t } = useLanguage();

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div
            className={`w-12 h-12 rounded-lg flex items-center justify-center ${
              door.isOpen ? 'bg-yellow-100 text-warning' : 'bg-gray-100 text-gray-500'
            }`}
          >
            {door.isOpen ? (
              <DoorOpen className="w-6 h-6" />
            ) : (
              <DoorClosed className="w-6 h-6" />
            )}
          </div>
          <div>
            <h3 className="font-semibold text-black">{door.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              {door.isLocked ? (
                <Lock className="w-4 h-4 text-success" />
              ) : (
                <Unlock className="w-4 h-4 text-warning" />
              )}
              <span className="text-sm text-gray-500">
                {door.isLocked ? t.security.locked : t.security.unlocked}
              </span>
            </div>
          </div>
        </div>
        <StatusBadge
          status={door.isOpen ? 'warning' : 'success'}
          label={door.isOpen ? t.security.open : t.security.closed}
        />
      </div>
    </Card>
  );
}
