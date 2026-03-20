import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Device, Sensor, Camera, Automation, Alert, SecurityState, Microcontroller, generateDeviceSecretKey } from '../types';
import { mockDevices } from '../data/mockDevices';
import { mockSensors } from '../data/mockSensors';
import { mockCameras } from '../data/mockCameras';
import { mockAutomations } from '../data/mockAutomations';
import { mockAlerts } from '../data/mockAlerts';
import { mockMicrocontrollers } from '../data/mockMicrocontrollers';

interface SmartHomeContextType {
  devices: Device[];
  sensors: Sensor[];
  cameras: Camera[];
  automations: Automation[];
  alerts: Alert[];
  security: SecurityState;
  microcontrollers: Microcontroller[];
  getMicrocontroller: (id?: string) => Microcontroller | undefined;
  toggleDevice: (deviceId: string) => void;
  setDeviceValue: (deviceId: string, value: number) => void;
  toggleAutomation: (automationId: string) => void;
  setSecurityMode: (mode: SecurityState['mode']) => void;
  markAlertRead: (alertId: string) => void;
  addAlert: (alert: Omit<Alert, 'id' | 'timestamp'>) => void;
  addDevice: (device: Omit<Device, 'id' | 'secretKey' | 'createdAt' | 'status'>) => Device;
  deleteDevice: (deviceId: string) => void;
  unreadAlertsCount: number;
}

const SmartHomeContext = createContext<SmartHomeContextType | undefined>(undefined);

export function SmartHomeProvider({ children }: { children: React.ReactNode }) {
  const [microcontrollers] = useState<Microcontroller[]>(mockMicrocontrollers);
  const [devices, setDevices] = useState<Device[]>(mockDevices);
  const [sensors, setSensors] = useState<Sensor[]>(mockSensors);
  const [cameras, setCameras] = useState<Camera[]>(mockCameras);
  const [automations, setAutomations] = useState<Automation[]>(mockAutomations);
  const [alerts, setAlerts] = useState<Alert[]>(mockAlerts);
  const [security, setSecurity] = useState<SecurityState>({
    mode: 'home',
    isAlarmTriggered: false,
    doors: [
      { id: 'door1', name: 'Porte entrée', isLocked: true, isOpen: false },
      { id: 'door2', name: 'Porte garage', isLocked: true, isOpen: false },
      { id: 'door3', name: 'Porte jardin', isLocked: false, isOpen: false },
    ],
  });

  const toggleDevice = useCallback((deviceId: string) => {
    setDevices((prev) =>
      prev.map((device) =>
        device.id === deviceId ? { ...device, isOn: !device.isOn } : device
      )
    );
  }, []);

  const setDeviceValue = useCallback((deviceId: string, value: number) => {
    setDevices((prev) =>
      prev.map((device) =>
        device.id === deviceId ? { ...device, value } : device
      )
    );
  }, []);

  const toggleAutomation = useCallback((automationId: string) => {
    setAutomations((prev) =>
      prev.map((auto) =>
        auto.id === automationId ? { ...auto, isEnabled: !auto.isEnabled } : auto
      )
    );
  }, []);

  const setSecurityMode = useCallback((mode: SecurityState['mode']) => {
    setSecurity((prev) => ({ ...prev, mode }));
  }, []);

  const markAlertRead = useCallback((alertId: string) => {
    setAlerts((prev) =>
      prev.map((alert) =>
        alert.id === alertId ? { ...alert, isRead: true } : alert
      )
    );
  }, []);

  const addAlert = useCallback((alert: Omit<Alert, 'id' | 'timestamp'>) => {
    const newAlert: Alert = {
      ...alert,
      id: `al${Date.now()}`,
      timestamp: new Date(),
    };
    setAlerts((prev) => [newAlert, ...prev]);
  }, []);

  const addDevice = useCallback((deviceData: Omit<Device, 'id' | 'secretKey' | 'createdAt' | 'status'>): Device => {
    const newDevice: Device = {
      ...deviceData,
      id: `d${Date.now()}`,
      secretKey: generateDeviceSecretKey(),
      status: 'unknown',
      createdAt: new Date(),
    };
    setDevices((prev) => [...prev, newDevice]);
    return newDevice;
  }, []);

  const deleteDevice = useCallback((deviceId: string) => {
    setDevices((prev) => prev.filter((device) => device.id !== deviceId));
  }, []);

  const getMicrocontroller = useCallback((id?: string) => {
    if (!id) return undefined;
    return microcontrollers.find((mc) => mc.id === id);
  }, [microcontrollers]);

  // Sensor simulation - update values periodically
  useEffect(() => {
    const interval = setInterval(() => {
      setSensors((prev) =>
        prev.map((sensor) => {
          let newValue = sensor.value;

          switch (sensor.type) {
            case 'temperature':
              newValue = sensor.value + (Math.random() - 0.5) * 0.5;
              newValue = Math.max(15, Math.min(35, newValue));
              break;
            case 'humidity':
              newValue = sensor.value + (Math.random() - 0.5) * 2;
              newValue = Math.max(20, Math.min(90, newValue));
              break;
            case 'gas':
              newValue = sensor.value + (Math.random() - 0.5) * 3;
              newValue = Math.max(0, Math.min(100, newValue));
              break;
            case 'motion':
              newValue = Math.random() > 0.95 ? 1 : 0;
              break;
          }

          return {
            ...sensor,
            value: Number(newValue.toFixed(1)),
            lastUpdated: new Date(),
          };
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Camera motion simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setCameras((prev) =>
        prev.map((camera) => ({
          ...camera,
          hasMotion: camera.isOnline && Math.random() > 0.9,
          lastMotion: camera.hasMotion ? new Date() : camera.lastMotion,
        }))
      );
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Device status simulation (simulating devices coming online/offline)
  useEffect(() => {
    const interval = setInterval(() => {
      setDevices((prev) =>
        prev.map((device) => ({
          ...device,
          lastSeen: device.status === 'online' ? new Date() : device.lastSeen,
          // Randomly change status for simulation (rare)
          status: Math.random() > 0.98
            ? (device.status === 'online' ? 'offline' : 'online')
            : device.status,
        }))
      );
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const unreadAlertsCount = alerts.filter((a) => !a.isRead).length;

  return (
    <SmartHomeContext.Provider
      value={{
        devices,
        sensors,
        cameras,
        automations,
        alerts,
        security,
        toggleDevice,
        setDeviceValue,
        toggleAutomation,
        setSecurityMode,
        markAlertRead,
        addAlert,
        addDevice,
        deleteDevice,
        microcontrollers,
        getMicrocontroller,
        unreadAlertsCount,
      }}
    >
      {children}
    </SmartHomeContext.Provider>
  );
}

export function useSmartHome() {
  const context = useContext(SmartHomeContext);
  if (context === undefined) {
    throw new Error('useSmartHome must be used within a SmartHomeProvider');
  }
  return context;
}
