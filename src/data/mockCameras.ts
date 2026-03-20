import { Camera } from '../types';

export const mockCameras: Camera[] = [
  {
    id: 'c1',
    name: 'Caméra entrée',
    room: 'entrance',
    isOnline: true,
    hasMotion: false,
    lastMotion: new Date(Date.now() - 3600000),
  },
  {
    id: 'c2',
    name: 'Caméra jardin',
    room: 'garden',
    isOnline: true,
    hasMotion: false,
    lastMotion: new Date(Date.now() - 7200000),
  },
  {
    id: 'c3',
    name: 'Caméra garage',
    room: 'garage',
    isOnline: true,
    hasMotion: false,
    lastMotion: new Date(Date.now() - 86400000),
  },
  {
    id: 'c4',
    name: 'Caméra salon',
    room: 'livingRoom',
    isOnline: false,
    hasMotion: false,
  },
];
