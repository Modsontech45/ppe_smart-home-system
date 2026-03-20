import { Video, VideoOff } from 'lucide-react';
import { Camera } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import StatusBadge from '../common/StatusBadge';

interface CameraPreviewProps {
  camera: Camera;
}

export default function CameraPreview({ camera }: CameraPreviewProps) {
  const { t } = useLanguage();

  return (
    <div className="relative rounded-lg overflow-hidden bg-gray-900 aspect-video">
      {camera.isOnline ? (
        <>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Video className="w-8 h-8 text-gray-600 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">{camera.name}</p>
            </div>
          </div>
          <div className="absolute top-2 left-2">
            <StatusBadge
              status={camera.hasMotion ? 'danger' : 'success'}
              label={camera.hasMotion ? t.cameras.motionDetected : t.cameras.online}
            />
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <VideoOff className="w-8 h-8 text-gray-600 mx-auto mb-2" />
            <p className="text-gray-500 text-sm">{camera.name}</p>
            <StatusBadge status="neutral" label={t.cameras.offline} />
          </div>
        </div>
      )}
    </div>
  );
}
