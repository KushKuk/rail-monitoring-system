export interface Sensor {
  id: string;
  name: string;
  unit: string;
}

export interface SensorReading {
  timestamp: string; // e.g., "Jan", "Feb"
  value: number;
  expected?: number;
}

export interface TrackPoint {
  id: string;
  name: string;
  gps: {
    lat: number;
    lng: number;
  };
  riskLevel: number; // 0 to 1
  mapPosition: {
    x: string; // percentage
    y: string; // percentage
  };
  latestPhotoUrl: string;
  sensors: {
    [sensorId: string]: number;
  };
  sensorHistory: {
    [sensorId: string]: SensorReading[];
  };
}

export interface Alert {
  id: string;
  sensorType: string;
  value: string;
  severity: 'Low' | 'Medium' | 'High';
  timestamp: number;
  trackPointId: string;
  trackPointName: string;
}
