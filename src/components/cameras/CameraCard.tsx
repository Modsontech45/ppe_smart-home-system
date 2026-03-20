import { Video, VideoOff, Activity } from 'lucide-react';
import { Camera } from '../../types';
import Card from '../common/Card';
import StatusBadge from '../common/StatusBadge';
import { useLanguage } from '../../context/LanguageContext';

interface CameraCardProps {
  camera: Camera;
}

export default function CameraCard({ camera }: CameraCardProps) {
  const { t } = useLanguage();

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

  return (
    <Card>
      {/* Camera Preview */}
      <div className="relative rounded-lg overflow-hidden bg-gray-900 aspect-video mb-4">
        {camera.isOnline ? (
          <>
            <div className="absolute inset-0 flex items-center justify-center">
              <Video className="w-12 h-12 text-gray-600" />
            </div>
            {/* Live indicator */}
            <div className="absolute top-2 left-2 flex items-center gap-1.5 bg-black bg-opacity-50 px-2 py-1 rounded">
              <span className="w-2 h-2 bg-danger rounded-full animate-pulse" />
              <span className="text-white text-xs font-medium">LIVE</span>
            </div>
            {/* Motion indicator */}
            {camera.hasMotion && (
              <div className="absolute top-2 right-2">
                <div className="flex items-center gap-1 bg-danger px-2 py-1 rounded">
                  <Activity className="w-3 h-3 text-white" />
                  <span className="text-white text-xs font-medium">Motion</span>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <VideoOff className="w-12 h-12 text-gray-600" />
          </div>
        )}
      </div>

      {/* Camera Info */}
      <div className="flex items-start justify-between mb-2">
        <div>
          <h3 className="font-semibold text-black">{camera.name}</h3>
          <p className="text-sm text-gray-500">
            {t.rooms[camera.room as keyof typeof t.rooms] || camera.room}
          </p>
        </div>
        <StatusBadge
          status={camera.isOnline ? 'success' : 'neutral'}
          label={camera.isOnline ? t.cameras.online : t.cameras.offline}
        />
      </div>

      {/* Last Motion */}
      {camera.isOnline && (
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-sm text-gray-500">{t.cameras.lastMotion}:</span>
          <span className="text-sm text-gray-700">{formatTime(camera.lastMotion)}</span>
        </div>
      )}

      {/* View Button */}
      {camera.isOnline && (
        <button className="w-full mt-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-blue-600 transition-colors">
          {t.cameras.viewLive}
        </button>
      )}
    </Card>
  );
}
