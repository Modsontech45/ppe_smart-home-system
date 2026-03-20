import { Alert } from '../types';

export const mockAlerts: Alert[] = [
  {
    id: 'al1',
    type: 'warning',
    title: 'Température élevée',
    message: 'La température du salon a atteint 27°C',
    timestamp: new Date(Date.now() - 1800000),
    isRead: false,
    sensorId: 's1',
  },
  {
    id: 'al2',
    type: 'info',
    title: 'Mouvement détecté',
    message: 'Mouvement détecté à l\'entrée',
    timestamp: new Date(Date.now() - 3600000),
    isRead: true,
    sensorId: 's7',
  },
  {
    id: 'al3',
    type: 'danger',
    title: 'Porte ouverte',
    message: 'La porte du garage est restée ouverte',
    timestamp: new Date(Date.now() - 7200000),
    isRead: false,
    sensorId: 's10',
  },
  {
    id: 'al4',
    type: 'info',
    title: 'Automatisation exécutée',
    message: 'Mode nuit activé automatiquement',
    timestamp: new Date(Date.now() - 28800000),
    isRead: true,
  },
];
