import { useState, useMemo } from 'react';
import { Plus, Wifi, WifiOff } from 'lucide-react';
import Header from '../components/layout/Header';
import DeviceCard from '../components/devices/DeviceCard';
import AddDeviceModal from '../components/devices/AddDeviceModal';
import Button from '../components/common/Button';
import { useLanguage } from '../context/LanguageContext';
import { useSmartHome } from '../context/SmartHomeContext';

export default function Devices() {
  const { t } = useLanguage();
  const { devices, toggleDevice, deleteDevice, getMicrocontroller, microcontrollers } = useSmartHome();
  const [selectedRoom, setSelectedRoom] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const rooms = useMemo(() => {
    const uniqueRooms = [...new Set(devices.map((d) => d.room))];
    return ['all', ...uniqueRooms];
  }, [devices]);

  const filteredDevices = useMemo(() => {
    if (selectedRoom === 'all') return devices;
    return devices.filter((d) => d.room === selectedRoom);
  }, [devices, selectedRoom]);

  const getRoomLabel = (room: string) => {
    if (room === 'all') return t.devices.all;
    return t.rooms[room as keyof typeof t.rooms] || room;
  };

  const connectedDevices = devices.filter((d) => d.status === 'online').length;
  const disconnectedDevices = devices.filter((d) => d.status === 'offline').length;
  const connectedMicrocontrollers = microcontrollers.filter((mc) => mc.status === 'connected').length;

  return (
    <div>
      <Header title={t.devices.title} />

      <div className="p-8">
        {/* Stats and Add Button */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex gap-4">
            <div className="bg-white rounded-lg border border-gray-200 px-4 py-2 flex items-center gap-2">
              <Wifi className="w-4 h-4 text-success" />
              <span className="text-success font-semibold">{connectedDevices}</span>
              <span className="text-gray-500">{t.devices.connected}</span>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 px-4 py-2 flex items-center gap-2">
              <WifiOff className="w-4 h-4 text-danger" />
              <span className="text-danger font-semibold">{disconnectedDevices}</span>
              <span className="text-gray-500">{t.devices.disconnected}</span>
            </div>
            <div className="bg-white rounded-lg border border-gray-200 px-4 py-2 flex items-center gap-2">
              <span className="text-primary font-semibold">{connectedMicrocontrollers}</span>
              <span className="text-gray-500">{t.microcontrollers.title}</span>
            </div>
          </div>
          <Button onClick={() => setShowAddModal(true)}>
            <Plus className="w-4 h-4 mr-2" />
            {t.devices.addDevice}
          </Button>
        </div>

        {/* Room Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {rooms.map((room) => (
            <button
              key={room}
              onClick={() => setSelectedRoom(room)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedRoom === room
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {getRoomLabel(room)}
            </button>
          ))}
        </div>

        {/* Devices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDevices.map((device) => (
            <DeviceCard
              key={device.id}
              device={device}
              onToggle={() => toggleDevice(device.id)}
              onDelete={() => deleteDevice(device.id)}
            />
          ))}
        </div>

        {filteredDevices.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">{t.devices.noDevices}</p>
          </div>
        )}
      </div>

      {/* Add Device Modal */}
      <AddDeviceModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} />
    </div>
  );
}
