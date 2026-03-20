import { useState } from 'react';
import { X, Copy, Check, Key, Code } from 'lucide-react';
import { Device } from '../../types';
import Button from '../common/Button';
import { useLanguage } from '../../context/LanguageContext';
import { useSmartHome } from '../../context/SmartHomeContext';
import { useAuth } from '../../context/AuthContext';

interface AddDeviceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const deviceTypes: Device['type'][] = [
  'light',
  'thermostat',
  'plug',
  'fan',
  'tv',
  'speaker',
  'blinds',
  'relay',
  'sensor_module',
  'custom',
];

const rooms = [
  'livingRoom', 'bedroom', 'kitchen', 'bathroom', 'garage', 'garden', 'office', 'entrance',
];

export default function AddDeviceModal({ isOpen, onClose }: AddDeviceModalProps) {
  const { t } = useLanguage();
  const { addDevice } = useSmartHome();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    type: 'light' as Device['type'],
    room: 'livingRoom',
  });

  const [createdDevice, setCreatedDevice] = useState<Device | null>(null);
  const [copiedKey, setCopiedKey] = useState<'api' | 'secret' | null>(null);
  const [showArduinoCode, setShowArduinoCode] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name) {
      return;
    }

    const newDevice = addDevice({
      name: formData.name,
      type: formData.type,
      room: formData.room,
      isOn: false,
      consumption: 0,
    });

    setCreatedDevice(newDevice);
  };

  const copyToClipboard = async (text: string, type: 'api' | 'secret') => {
    await navigator.clipboard.writeText(text);
    setCopiedKey(type);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleClose = () => {
    setFormData({ name: '', type: 'light', room: 'livingRoom' });
    setCreatedDevice(null);
    setShowArduinoCode(false);
    onClose();
  };

  const generateArduinoCode = () => {
    if (!createdDevice || !user) return '';
    return `// Configuration pour ${createdDevice.name}
// Maison Intelligente - Code ESP32/ESP8266

#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

// WiFi Configuration
const char* ssid = "VOTRE_WIFI_SSID";
const char* password = "VOTRE_WIFI_PASSWORD";

// API Configuration
const char* API_ENDPOINT = "https://api.maison-intelligente.fr";
const char* API_KEY = "${user.apiKey}";
const char* DEVICE_SECRET = "${createdDevice.secretKey}";

// Pin Configuration
const int RELAY_PIN = 23;  // Modifiez selon votre câblage

void setup() {
  Serial.begin(115200);
  pinMode(RELAY_PIN, OUTPUT);

  // Connexion WiFi
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\\nConnecté au WiFi");
  Serial.print("IP: ");
  Serial.println(WiFi.localIP());
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;

    // Récupérer l'état de l'appareil
    String url = String(API_ENDPOINT) + "/devices/state";
    http.begin(url);
    http.addHeader("X-API-Key", API_KEY);
    http.addHeader("X-Device-Secret", DEVICE_SECRET);

    int httpCode = http.GET();

    if (httpCode == 200) {
      String payload = http.getString();
      DynamicJsonDocument doc(1024);
      deserializeJson(doc, payload);

      bool isOn = doc["isOn"];
      digitalWrite(RELAY_PIN, isOn ? HIGH : LOW);
    }

    http.end();
  }

  delay(2000);  // Vérifier toutes les 2 secondes
}

// Pour envoyer des données au serveur
void sendSensorData(float value) {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;

    String url = String(API_ENDPOINT) + "/devices/data";
    http.begin(url);
    http.addHeader("Content-Type", "application/json");
    http.addHeader("X-API-Key", API_KEY);
    http.addHeader("X-Device-Secret", DEVICE_SECRET);

    DynamicJsonDocument doc(256);
    doc["value"] = value;

    String jsonString;
    serializeJson(doc, jsonString);

    http.POST(jsonString);
    http.end();
  }
}`;
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black bg-opacity-50" onClick={handleClose} />
      <div className="relative bg-white rounded-xl shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h3 className="text-lg font-semibold text-black">
            {createdDevice ? t.devices.deviceCreated : t.devices.addDevice}
          </h3>
          <button
            onClick={handleClose}
            className="p-1 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {!createdDevice ? (
          /* Form */
          <form onSubmit={handleSubmit} className="p-4 space-y-6">
            {/* Device Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t.devices.deviceName}
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                placeholder="Ex: Lampe du salon"
                required
              />
            </div>

            {/* Device Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t.devices.deviceType}
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData((prev) => ({ ...prev, type: e.target.value as Device['type'] }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              >
                {deviceTypes.map((type) => (
                  <option key={type} value={type}>
                    {t.devices.types[type as keyof typeof t.devices.types] || type}
                  </option>
                ))}
              </select>
            </div>

            {/* Room */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {t.devices.selectRoom}
              </label>
              <select
                value={formData.room}
                onChange={(e) => setFormData((prev) => ({ ...prev, room: e.target.value }))}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              >
                {rooms.map((room) => (
                  <option key={room} value={room}>
                    {t.rooms[room as keyof typeof t.rooms] || room}
                  </option>
                ))}
              </select>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
              <Button type="button" variant="secondary" onClick={handleClose}>
                {t.common.cancel}
              </Button>
              <Button type="submit" disabled={!formData.name}>
                {t.devices.addDevice}
              </Button>
            </div>
          </form>
        ) : (
          /* Success - Show Keys */
          <div className="p-4 space-y-6">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 font-medium">
                {t.devices.deviceCreated}
              </p>
            </div>

            {/* API Key */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Key className="w-4 h-4" />
                {t.api.apiKey}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={user?.apiKey || ''}
                  readOnly
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg font-mono text-sm"
                />
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => copyToClipboard(user?.apiKey || '', 'api')}
                >
                  {copiedKey === 'api' ? (
                    <Check className="w-4 h-4 text-success" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <p className="mt-1 text-xs text-gray-500">{t.api.apiKeyWarning}</p>
            </div>

            {/* Device Secret Key */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                <Key className="w-4 h-4" />
                {t.devices.secretKey}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={createdDevice.secretKey}
                  readOnly
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg font-mono text-sm"
                />
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => copyToClipboard(createdDevice.secretKey, 'secret')}
                >
                  {copiedKey === 'secret' ? (
                    <Check className="w-4 h-4 text-success" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Arduino Code Toggle */}
            <div>
              <button
                onClick={() => setShowArduinoCode(!showArduinoCode)}
                className="flex items-center gap-2 text-primary font-medium hover:underline"
              >
                <Code className="w-4 h-4" />
                {showArduinoCode ? 'Masquer le code Arduino' : t.devices.arduinoCode}
              </button>

              {showArduinoCode && (
                <div className="mt-3 relative">
                  <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg overflow-x-auto text-xs">
                    {generateArduinoCode()}
                  </pre>
                  <button
                    onClick={() => copyToClipboard(generateArduinoCode(), 'api')}
                    className="absolute top-2 right-2 p-2 bg-gray-700 rounded hover:bg-gray-600 transition-colors"
                  >
                    <Copy className="w-4 h-4 text-white" />
                  </button>
                </div>
              )}
            </div>

            {/* Close Button */}
            <div className="flex justify-end pt-4 border-t border-gray-200">
              <Button onClick={handleClose}>
                {t.common.close}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
