import { Automation } from '../types';

export const mockAutomations: Automation[] = [
  {
    id: 'a1',
    name: 'Éclairage automatique entrée',
    description: 'Allume la lumière quand un mouvement est détecté à l\'entrée',
    trigger: {
      type: 'sensor',
      condition: 'motion_detected',
      value: 's7',
    },
    actions: [
      { deviceId: 'd1', action: 'turnOn' },
    ],
    isEnabled: true,
    lastTriggered: new Date(Date.now() - 3600000),
  },
  {
    id: 'a2',
    name: 'Mode nuit',
    description: 'Éteint toutes les lumières à 23h00',
    trigger: {
      type: 'time',
      condition: 'at',
      value: '23:00',
    },
    actions: [
      { deviceId: 'd1', action: 'turnOff' },
      { deviceId: 'd5', action: 'turnOff' },
      { deviceId: 'd8', action: 'turnOff' },
      { deviceId: 'd11', action: 'turnOff' },
    ],
    isEnabled: true,
    lastTriggered: new Date(Date.now() - 28800000),
  },
  {
    id: 'a3',
    name: 'Réveil matin',
    description: 'Ouvre les stores et allume la lumière à 7h00',
    trigger: {
      type: 'time',
      condition: 'at',
      value: '07:00',
    },
    actions: [
      { deviceId: 'd7', action: 'setValue', value: 0 },
      { deviceId: 'd5', action: 'turnOn' },
    ],
    isEnabled: true,
    lastTriggered: new Date(Date.now() - 43200000),
  },
  {
    id: 'a4',
    name: 'Alerte température élevée',
    description: 'Active le ventilateur si la température dépasse 27°C',
    trigger: {
      type: 'sensor',
      condition: 'above',
      value: 27,
    },
    actions: [
      { deviceId: 'd4', action: 'turnOn' },
      { deviceId: 'd6', action: 'setValue', value: 22 },
    ],
    isEnabled: false,
  },
  {
    id: 'a5',
    name: 'Économie d\'énergie',
    description: 'Éteint les appareils non essentiels quand personne n\'est présent',
    trigger: {
      type: 'sensor',
      condition: 'no_motion',
      value: 1800,
    },
    actions: [
      { deviceId: 'd2', action: 'turnOff' },
      { deviceId: 'd3', action: 'turnOff' },
    ],
    isEnabled: true,
  },
];
