import type { Sensor, TrackPoint, Alert } from './types';

export const sensors: Sensor[] = [
  { id: 'vibration', name: 'Vibration', unit: 'm/s²' },
  { id: 'temperature', name: 'Rail Temperature', unit: '°C' },
  { id: 'alignment', name: 'Track Alignment', unit: 'mm' },
  { id: 'strain', name: 'Rail Strain', unit: 'με' },
];

export const trackPoints: TrackPoint[] = [
  {
    id: 'tp-del-01',
    name: 'Delhi Junction',
    gps: { lat: 28.6654, lng: 77.2198 },
    riskLevel: 0.9,
    mapPosition: { x: '48%', y: '40%' },
    latestPhotoUrl: 'https://picsum.photos/600/400',
    sensors: {
      vibration: 1.2,
      temperature: 45,
      alignment: 3.1,
      strain: 550,
    },
    sensorHistory: {
      vibration: [
        { timestamp: 'Jan', value: 0.5, expected: 0.4 },
        { timestamp: 'Feb', value: 0.6, expected: 0.4 },
        { timestamp: 'Mar', value: 0.55, expected: 0.45 },
        { timestamp: 'Apr', value: 0.7, expected: 0.5 },
        { timestamp: 'May', value: 0.9, expected: 0.6 },
        { timestamp: 'Jun', value: 1.2, expected: 0.7 },
      ],
      temperature: [
        { timestamp: 'Jan', value: 22, expected: 24 },
        { timestamp: 'Feb', value: 25, expected: 26 },
        { timestamp: 'Mar', value: 30, expected: 31 },
        { timestamp: 'Apr', value: 38, expected: 36 },
        { timestamp: 'May', value: 42, expected: 40 },
        { timestamp: 'Jun', value: 45, expected: 41 },
      ],
      alignment: [
        { timestamp: 'Jan', value: 1.1, expected: 1.0 },
        { timestamp: 'Feb', value: 1.3, expected: 1.0 },
        { timestamp: 'Mar', value: 1.2, expected: 1.1 },
        { timestamp: 'Apr', value: 2.0, expected: 1.2 },
        { timestamp: 'May', value: 2.5, expected: 1.5 },
        { timestamp: 'Jun', value: 3.1, expected: 1.8 },
      ],
      strain: [
        { timestamp: 'Jan', value: 300, expected: 280 },
        { timestamp: 'Feb', value: 320, expected: 290 },
        { timestamp: 'Mar', value: 310, expected: 300 },
        { timestamp: 'Apr', value: 400, expected: 320 },
        { timestamp: 'May', value: 480, expected: 350 },
        { timestamp: 'Jun', value: 550, expected: 380 },
      ],
    },
  },
  {
    id: 'tp-mum-02',
    name: 'Mumbai CST',
    gps: { lat: 18.9401, lng: 72.8355 },
    riskLevel: 0.4,
    mapPosition: { x: '40%', y: '65%' },
    latestPhotoUrl: 'https://picsum.photos/600/401',
    sensors: {
      vibration: 0.4,
      temperature: 32,
      alignment: 0.8,
      strain: 210,
    },
    sensorHistory: {
       vibration: [
        { timestamp: 'Jan', value: 0.2, expected: 0.2 }, 
        { timestamp: 'Feb', value: 0.3, expected: 0.2 }, 
        { timestamp: 'Mar', value: 0.25, expected: 0.25 }, 
        { timestamp: 'Apr', value: 0.3, expected: 0.25 }, 
        { timestamp: 'May', value: 0.35, expected: 0.3 }, 
        { timestamp: 'Jun', value: 0.4, expected: 0.3 }
      ],
       temperature: [
        { timestamp: 'Jan', value: 28, expected: 28 }, 
        { timestamp: 'Feb', value: 29, expected: 29 }, 
        { timestamp: 'Mar', value: 30, expected: 30 }, 
        { timestamp: 'Apr', value: 31, expected: 31 }, 
        { timestamp: 'May', value: 32, expected: 32 }, 
        { timestamp: 'Jun', value: 32, expected: 32 }
      ],
       alignment: [
        { timestamp: 'Jan', value: 0.5, expected: 0.5 }, 
        { timestamp: 'Feb', value: 0.6, expected: 0.5 }, 
        { timestamp: 'Mar', value: 0.5, expected: 0.5 }, 
        { timestamp: 'Apr', value: 0.7, expected: 0.6 }, 
        { timestamp: 'May', value: 0.8, expected: 0.6 }, 
        { timestamp: 'Jun', value: 0.8, expected: 0.6 }
      ],
       strain: [
        { timestamp: 'Jan', value: 150, expected: 150 }, 
        { timestamp: 'Feb', value: 160, expected: 155 }, 
        { timestamp: 'Mar', value: 155, expected: 160 }, 
        { timestamp: 'Apr', value: 180, expected: 170 }, 
        { timestamp: 'May', value: 200, expected: 180 }, 
        { timestamp: 'Jun', value: 210, expected: 190 }
      ],
    },
  },
  {
    id: 'tp-kol-03',
    name: 'Kolkata Howrah',
    gps: { lat: 22.5827, lng: 88.3431 },
    riskLevel: 0.65,
    mapPosition: { x: '73%', y: '56%' },
    latestPhotoUrl: 'https://picsum.photos/600/402',
    sensors: {
      vibration: 0.7,
      temperature: 38,
      alignment: 1.5,
      strain: 350,
    },
    sensorHistory: {
        vibration: [
          { timestamp: 'Jan', value: 0.4, expected: 0.4 }, 
          { timestamp: 'Feb', value: 0.45, expected: 0.4 }, 
          { timestamp: 'Mar', value: 0.5, expected: 0.45 }, 
          { timestamp: 'Apr', value: 0.6, expected: 0.5 }, 
          { timestamp: 'May', value: 0.65, expected: 0.5 }, 
          { timestamp: 'Jun', value: 0.7, expected: 0.5 }
        ],
        temperature: [
          { timestamp: 'Jan', value: 25, expected: 26 }, 
          { timestamp: 'Feb', value: 28, expected: 29 }, 
          { timestamp: 'Mar', value: 32, expected: 32 }, 
          { timestamp: 'Apr', value: 35, expected: 36 }, 
          { timestamp: 'May', value: 37, expected: 38 }, 
          { timestamp: 'Jun', value: 38, expected: 38 }
        ],
        alignment: [
          { timestamp: 'Jan', value: 0.8, expected: 0.8 }, 
          { timestamp: 'Feb', value: 0.9, expected: 0.8 }, 
          { timestamp: 'Mar', value: 1.0, expected: 0.9 }, 
          { timestamp: 'Apr', value: 1.2, expected: 1.0 }, 
          { timestamp: 'May', value: 1.4, expected: 1.0 }, 
          { timestamp: 'Jun', value: 1.5, expected: 1.1 }
        ],
        strain: [
          { timestamp: 'Jan', value: 200, expected: 200 },
          { timestamp: 'Feb', value: 220, expected: 210 }, 
          { timestamp: 'Mar', value: 250, expected: 230 }, 
          { timestamp: 'Apr', value: 300, expected: 250 }, 
          { timestamp: 'May', value: 330, expected: 280 }, 
          { timestamp: 'Jun', value: 350, expected: 300 }
        ],
    },
  },
  {
    id: 'tp-chn-04',
    name: 'Chennai Central',
    gps: { lat: 13.0827, lng: 80.2707 },
    riskLevel: 0.2,
    mapPosition: { x: '55%', y: '80%' },
    latestPhotoUrl: 'https://picsum.photos/600/403',
    sensors: {
      vibration: 0.3,
      temperature: 34,
      alignment: 0.5,
      strain: 180,
    },
    sensorHistory: {
        vibration: [
          { timestamp: 'Jan', value: 0.1, expected: 0.1 }, 
          { timestamp: 'Feb', value: 0.15, expected: 0.1 }, 
          { timestamp: 'Mar', value: 0.2, expected: 0.15 }, 
          { timestamp: 'Apr', value: 0.25, expected: 0.2 }, 
          { timestamp: 'May', value: 0.3, expected: 0.2 }, 
          { timestamp: 'Jun', value: 0.3, expected: 0.2 }
        ],
        temperature: [
          { timestamp: 'Jan', value: 29, expected: 29 }, 
          { timestamp: 'Feb', value: 30, expected: 30 }, 
          { timestamp: 'Mar', value: 32, expected: 32 }, 
          { timestamp: 'Apr', value: 33, expected: 33 }, 
          { timestamp: 'May', value: 34, expected: 34 }, 
          { timestamp: 'Jun', value: 34, expected: 34 }
        ],
        alignment: [
          { timestamp: 'Jan', value: 0.2, expected: 0.2 }, 
          { timestamp: 'Feb', value: 0.2, expected: 0.2 }, 
          { timestamp: 'Mar', value: 0.3, expected: 0.3 }, 
          { timestamp: 'Apr', value: 0.4, expected: 0.3 }, 
          { timestamp: 'May', value: 0.5, expected: 0.3 }, 
          { timestamp: 'Jun', value: 0.5, expected: 0.3 }
        ],
        strain: [
          { timestamp: 'Jan', value: 100, expected: 100 }, 
          { timestamp: 'Feb', value: 110, expected: 105 }, 
          { timestamp: 'Mar', value: 130, expected: 110 }, 
          { timestamp: 'Apr', value: 150, expected: 120 }, 
          { timestamp: 'May', value: 170, expected: 130 }, 
          { timestamp: 'Jun', value: 180, expected: 140 }
        ],
    },
  },
];

export const alerts: Alert[] = [
  {
    id: 'alert-1',
    sensorType: 'Rail Temperature',
    value: '45°C',
    severity: 'High',
    timestamp: Date.now() - 2 * 60 * 1000,
    trackPointId: 'tp-del-01',
    trackPointName: 'Delhi Junction',
  },
  {
    id: 'alert-2',
    sensorType: 'Track Alignment',
    value: '3.1mm',
    severity: 'High',
    timestamp: Date.now() - 5 * 60 * 1000,
    trackPointId: 'tp-del-01',
    trackPointName: 'Delhi Junction',
  },
  {
    id: 'alert-3',
    sensorType: 'Vibration',
    value: '0.7m/s²',
    severity: 'Medium',
    timestamp: Date.now() - 15 * 60 * 1000,
    trackPointId: 'tp-kol-03',
    trackPointName: 'Kolkata Howrah',
  },
  {
    id: 'alert-4',
    sensorType: 'Rail Strain',
    value: '350με',
    severity: 'Medium',
    timestamp: Date.now() - 30 * 60 * 1000,
    trackPointId: 'tp-kol-03',
    trackPointName: 'Kolkata Howrah',
  },
    {
    id: 'alert-5',
    sensorType: 'Vibration',
    value: '0.4m/s²',
    severity: 'Low',
    timestamp: Date.now() - 60 * 60 * 1000,
    trackPointId: 'tp-mum-02',
    trackPointName: 'Mumbai CST',
  },
];
