'use client';

import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import type { TrackPoint } from '@/lib/types';
import { useRouter } from 'next/navigation';

// Fix for default icon path issue with webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

interface InteractiveMapProps {
  trackPoints: TrackPoint[];
}

const createRiskIcon = (riskLevel: number) => {
  const riskHue = 120 - (riskLevel * 120); // 0 (red) to 120 (green)
  const riskColor = `hsl(${riskHue}, 80%, 50%)`;
  
  const pulseClass = riskLevel > 0.8 ? 'pulse-risk-high' : '';

  return L.divIcon({
    html: `<span style="background-color: ${riskColor}; box-shadow: 0 0 10px 2px ${riskColor};" class="relative flex h-3 w-3 rounded-full ${pulseClass}"></span>`,
    className: 'bg-transparent border-0',
    iconSize: [12, 12],
    iconAnchor: [6, 6],
  });
};


export function InteractiveMap({ trackPoints }: InteractiveMapProps) {
    const router = useRouter();

  if (typeof window === 'undefined') {
    return <div className="w-full h-full bg-muted animate-pulse"></div>;
  }

  return (
    <MapContainer center={[22.5, 82.5]} zoom={5} scrollWheelZoom={true} className="w-full h-full rounded-md">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
       <TileLayer
        attribution='&copy; <a href="https://www.openrailwaymap.org/">OpenRailwayMap</a>'
        url="https://{s}.tiles.openrailwaymap.org/standard/{z}/{x}/{y}.png"
      />
      {trackPoints.map((point) => (
        <Marker 
          key={point.id} 
          position={[point.gps.lat, point.gps.lng]} 
          icon={createRiskIcon(point.riskLevel)}
          eventHandlers={{
            click: () => {
              router.push(`/dashboard/track/${point.id}`);
            },
          }}
        >
          <Tooltip>
            <p className="font-semibold">{point.name}</p>
            <p>Risk Level: {(point.riskLevel * 100).toFixed(0)}%</p>
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
