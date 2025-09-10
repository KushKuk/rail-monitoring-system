import type { Sensor, TrackPoint, Alert } from './types';

export const sensors: Sensor[] = [
  { id: 'vibration', name: 'Vibration', unit: 'm/s²' },
  { id: 'temperature', name: 'Rail Temperature', unit: '°C' },
  { id: 'alignment', name: 'Track Alignment', unit: 'mm' },
  { id: 'strain', name: 'Rail Strain', unit: 'με' },
];

const now = new Date();
const hourlyTimestamps = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now);
    d.setHours(now.getHours() - (5 - i));
    return `${d.getHours().toString().padStart(2, '0')}:00`;
});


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
        { timestamp: hourlyTimestamps[0], value: 0.5, expected: 0.4 },
        { timestamp: hourlyTimestamps[1], value: 0.6, expected: 0.4 },
        { timestamp: hourlyTimestamps[2], value: 0.55, expected: 0.45 },
        { timestamp: hourlyTimestamps[3], value: 0.7, expected: 0.5 },
        { timestamp: hourlyTimestamps[4], value: 0.9, expected: 0.6 },
        { timestamp: hourlyTimestamps[5], value: 1.2, expected: 0.7 },
      ],
      temperature: [
        { timestamp: hourlyTimestamps[0], value: 40, expected: 41 },
        { timestamp: hourlyTimestamps[1], value: 41, expected: 41 },
        { timestamp: hourlyTimestamps[2], value: 42, expected: 42 },
        { timestamp: hourlyTimestamps[3], value: 44, expected: 42 },
        { timestamp: hourlyTimestamps[4], value: 45, expected: 43 },
        { timestamp: hourlyTimestamps[5], value: 45, expected: 43 },
      ],
      alignment: [
        { timestamp: hourlyTimestamps[0], value: 1.1, expected: 1.0 },
        { timestamp: hourlyTimestamps[1], value: 1.3, expected: 1.0 },
        { timestamp: hourlyTimestamps[2], value: 1.2, expected: 1.1 },
        { timestamp: hourlyTimestamps[3], value: 2.0, expected: 1.2 },
        { timestamp: hourlyTimestamps[4], value: 2.5, expected: 1.5 },
        { timestamp: hourlyTimestamps[5], value: 3.1, expected: 1.8 },
      ],
      strain: [
        { timestamp: hourlyTimestamps[0], value: 300, expected: 280 },
        { timestamp: hourlyTimestamps[1], value: 320, expected: 290 },
        { timestamp: hourlyTimestamps[2], value: 310, expected: 300 },
        { timestamp: hourlyTimestamps[3], value: 400, expected: 320 },
        { timestamp: hourlyTimestamps[4], value: 480, expected: 350 },
        { timestamp: hourlyTimestamps[5], value: 550, expected: 380 },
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
        { timestamp: hourlyTimestamps[0], value: 0.2, expected: 0.2 }, 
        { timestamp: hourlyTimestamps[1], value: 0.3, expected: 0.2 }, 
        { timestamp: hourlyTimestamps[2], value: 0.25, expected: 0.25 }, 
        { timestamp: hourlyTimestamps[3], value: 0.3, expected: 0.25 }, 
        { timestamp: hourlyTimestamps[4], value: 0.35, expected: 0.3 }, 
        { timestamp: hourlyTimestamps[5], value: 0.4, expected: 0.3 }
      ],
       temperature: [
        { timestamp: hourlyTimestamps[0], value: 30, expected: 32 }, 
        { timestamp: hourlyTimestamps[1], value: 31, expected: 32 }, 
        { timestamp: hourlyTimestamps[2], value: 32, expected: 32 }, 
        { timestamp: hourlyTimestamps[3], value: 32, expected: 32 }, 
        { timestamp: hourlyTimestamps[4], value: 33, expected: 32 }, 
        { timestamp: hourlyTimestamps[5], value: 32, expected: 32 }
      ],
       alignment: [
        { timestamp: hourlyTimestamps[0], value: 0.5, expected: 0.5 }, 
        { timestamp: hourlyTimestamps[1], value: 0.6, expected: 0.5 }, 
        { timestamp: hourlyTimestamps[2], value: 0.5, expected: 0.5 }, 
        { timestamp: hourlyTimestamps[3], value: 0.7, expected: 0.6 }, 
        { timestamp: hourlyTimestamps[4], value: 0.8, expected: 0.6 }, 
        { timestamp: hourlyTimestamps[5], value: 0.8, expected: 0.6 }
      ],
       strain: [
        { timestamp: hourlyTimestamps[0], value: 150, expected: 150 }, 
        { timestamp: hourlyTimestamps[1], value: 160, expected: 155 }, 
        { timestamp: hourlyTimestamps[2], value: 155, expected: 160 }, 
        { timestamp: hourlyTimestamps[3], value: 180, expected: 170 }, 
        { timestamp: hourlyTimestamps[4], value: 200, expected: 180 }, 
        { timestamp: hourlyTimestamps[5], value: 210, expected: 190 }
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
          { timestamp: hourlyTimestamps[0], value: 0.4, expected: 0.4 }, 
          { timestamp: hourlyTimestamps[1], value: 0.45, expected: 0.4 }, 
          { timestamp: hourlyTimestamps[2], value: 0.5, expected: 0.45 }, 
          { timestamp: hourlyTimestamps[3], value: 0.6, expected: 0.5 }, 
          { timestamp: hourlyTimestamps[4], value: 0.65, expected: 0.5 }, 
          { timestamp: hourlyTimestamps[5], value: 0.7, expected: 0.5 }
        ],
        temperature: [
          { timestamp: hourlyTimestamps[0], value: 35, expected: 36 }, 
          { timestamp: hourlyTimestamps[1], value: 36, expected: 36 }, 
          { timestamp: hourlyTimestamps[2], value: 37, expected: 37 }, 
          { timestamp: hourlyTimestamps[3], value: 38, expected: 37 }, 
          { timestamp: hourlyTimestamps[4], value: 38, expected: 38 }, 
          { timestamp: hourlyTimestamps[5], value: 38, expected: 38 }
        ],
        alignment: [
          { timestamp: hourlyTimestamps[0], value: 0.8, expected: 0.8 }, 
          { timestamp: hourlyTimestamps[1], value: 0.9, expected: 0.8 }, 
          { timestamp: hourlyTimestamps[2], value: 1.0, expected: 0.9 }, 
          { timestamp: hourlyTimestamps[3], value: 1.2, expected: 1.0 }, 
          { timestamp: hourlyTimestamps[4], value: 1.4, expected: 1.0 }, 
          { timestamp: hourlyTimestamps[5], value: 1.5, expected: 1.1 }
        ],
        strain: [
          { timestamp: hourlyTimestamps[0], value: 200, expected: 200 },
          { timestamp: hourlyTimestamps[1], value: 220, expected: 210 }, 
          { timestamp: hourlyTimestamps[2], value: 250, expected: 230 }, 
          { timestamp: hourlyTimestamps[3], value: 300, expected: 250 }, 
          { timestamp: hourlyTimestamps[4], value: 330, expected: 280 }, 
          { timestamp: hourlyTimestamps[5], value: 350, expected: 300 }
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
          { timestamp: hourlyTimestamps[0], value: 0.1, expected: 0.1 }, 
          { timestamp: hourlyTimestamps[1], value: 0.15, expected: 0.1 }, 
          { timestamp: hourlyTimestamps[2], value: 0.2, expected: 0.15 }, 
          { timestamp: hourlyTimestamps[3], value: 0.25, expected: 0.2 }, 
          { timestamp: hourlyTimestamps[4], value: 0.3, expected: 0.2 }, 
          { timestamp: hourlyTimestamps[5], value: 0.3, expected: 0.2 }
        ],
        temperature: [
          { timestamp: hourlyTimestamps[0], value: 32, expected: 34 }, 
          { timestamp: hourlyTimestamps[1], value: 33, expected: 34 }, 
          { timestamp: hourlyTimestamps[2], value: 33, expected: 34 }, 
          { timestamp: hourlyTimestamps[3], value: 34, expected: 34 }, 
          { timestamp: hourlyTimestamps[4], value: 34, expected: 34 }, 
          { timestamp: hourlyTimestamps[5], value: 34, expected: 34 }
        ],
        alignment: [
          { timestamp: hourlyTimestamps[0], value: 0.2, expected: 0.2 }, 
          { timestamp: hourlyTimestamps[1], value: 0.2, expected: 0.2 }, 
          { timestamp: hourlyTimestamps[2], value: 0.3, expected: 0.3 }, 
          { timestamp: hourlyTimestamps[3], value: 0.4, expected: 0.3 }, 
          { timestamp: hourlyTimestamps[4], value: 0.5, expected: 0.3 }, 
          { timestamp: hourlyTimestamps[5], value: 0.5, expected: 0.3 }
        ],
        strain: [
          { timestamp: hourlyTimestamps[0], value: 100, expected: 100 }, 
          { timestamp: hourlyTimestamps[1], value: 110, expected: 105 }, 
          { timestamp: hourlyTimestamps[2], value: 130, expected: 110 }, 
          { timestamp: hourlyTimestamps[3], value: 150, expected: 120 }, 
          { timestamp: hourlyTimestamps[4], value: 170, expected: 130 }, 
          { timestamp: hourlyTimestamps[5], value: 180, expected: 140 }
        ],
    },
  },
];

const baseTime = 1722445200000; // A fixed point in time: 2024-07-31 17:00:00 UTC

export const alerts: Alert[] = [
  {
    id: 'alert-1',
    sensorType: 'Rail Temperature',
    value: '45°C',
    severity: 'High',
    timestamp: baseTime - 2 * 60 * 1000, // 2 minutes before baseTime
    trackPointId: 'tp-del-01',
    trackPointName: 'Delhi Junction',
  },
  {
    id: 'alert-2',
    sensorType: 'Track Alignment',
    value: '3.1mm',
    severity: 'High',
    timestamp: baseTime - 5 * 60 * 1000, // 5 minutes before baseTime
    trackPointId: 'tp-del-01',
    trackPointName: 'Delhi Junction',
  },
  {
    id: 'alert-3',
    sensorType: 'Vibration',
    value: '0.7m/s²',
    severity: 'Medium',
    timestamp: baseTime - 15 * 60 * 1000, // 15 minutes before baseTime
    trackPointId: 'tp-kol-03',
    trackPointName: 'Kolkata Howrah',
  },
  {
    id: 'alert-4',
    sensorType: 'Rail Strain',
    value: '350με',
    severity: 'Medium',
    timestamp: baseTime - 30 * 60 * 1000, // 30 minutes before baseTime
    trackPointId: 'tp-kol-03',
    trackPointName: 'Kolkata Howrah',
  },
    {
    id: 'alert-5',
    sensorType: 'Vibration',
    value: '0.4m/s²',
    severity: 'Low',
    timestamp: baseTime - 60 * 60 * 1000, // 1 hour before baseTime
    trackPointId: 'tp-mum-02',
    trackPointName: 'Mumbai CST',
  },
];
