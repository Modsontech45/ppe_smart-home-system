import Header from '../components/layout/Header';
import CameraCard from '../components/cameras/CameraCard';
import { useLanguage } from '../context/LanguageContext';
import { useSmartHome } from '../context/SmartHomeContext';

export default function Cameras() {
  const { t } = useLanguage();
  const { cameras } = useSmartHome();

  const onlineCameras = cameras.filter((c) => c.isOnline);
  const offlineCameras = cameras.filter((c) => !c.isOnline);

  return (
    <div>
      <Header title={t.cameras.title} />

      <div className="p-8">
        {/* Stats */}
        <div className="flex gap-4 mb-6">
          <div className="bg-white rounded-lg border border-gray-200 px-4 py-2">
            <span className="text-success font-semibold">{onlineCameras.length}</span>
            <span className="text-gray-500 ml-2">{t.cameras.online}</span>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 px-4 py-2">
            <span className="text-gray-500 font-semibold">{offlineCameras.length}</span>
            <span className="text-gray-500 ml-2">{t.cameras.offline}</span>
          </div>
        </div>

        {/* Cameras Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cameras.map((camera) => (
            <CameraCard key={camera.id} camera={camera} />
          ))}
        </div>
      </div>
    </div>
  );
}
