import Link from 'next/link';
import {
  ChevronLeft,
  MapPin,
  Image as ImageIcon,
  Thermometer,
  Zap,
  Activity,
  CircuitBoard,
} from 'lucide-react';
import { notFound } from 'next/navigation';
import Image from 'next/image';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { trackPoints, sensors as allSensors } from '@/lib/mock-data';
import { AiAnalysisCard } from '@/components/track-point/ai-analysis-card';
import { SensorDataChart } from '@/components/track-point/sensor-data-chart';

interface PageProps {
  params: { id: string };
  searchParams: { sensor?: string };
}

export default function TrackPointDetailPage({ params, searchParams }: PageProps) {
  const trackPoint = trackPoints.find((p) => p.id === params.id);

  if (!trackPoint) {
    notFound();
  }

  const selectedSensorId = searchParams.sensor || 'vibration';

  return (
    <div className="flex min-h-screen w-full flex-col bg-muted/40">
      <div className="flex flex-col sm:gap-4 sm:py-4">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <Button asChild size="icon" variant="outline" className="h-8 w-8">
            <Link href="/dashboard">
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Back</span>
            </Link>
          </Button>
          <h1 className="flex-1 shrink-0 whitespace-nowrap text-xl font-semibold font-headline tracking-tight sm:grow-0">
            {trackPoint.name}
          </h1>
          <Badge variant="outline" className="ml-auto sm:ml-0">
            Risk: {(trackPoint.riskLevel * 100).toFixed(0)}%
          </Badge>
        </header>
        <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 lg:grid-cols-3 xl:grid-cols-3">
          <div className="grid auto-rows-max items-start gap-4 md:gap-8 lg:col-span-2">
            <SensorDataChart 
              trackPoint={trackPoint}
              sensors={allSensors}
              initialSensorId={selectedSensorId}
            />
            <AiAnalysisCard trackPoint={trackPoint} />
            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Latest Sensor Data</CardTitle>
                <CardDescription>Current values from all active sensors at this location.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Sensor Type</TableHead>
                      <TableHead className="text-right">Current Value</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allSensors.map(sensor => (
                      <TableRow key={sensor.id}>
                        <TableCell className="font-medium flex items-center gap-2">
                            {sensor.id === 'temperature' && <Thermometer className="h-4 w-4 text-muted-foreground"/>}
                            {sensor.id === 'alignment' && <Activity className="h-4 w-4 text-muted-foreground"/>}
                            {sensor.id === 'vibration' && <Zap className="h-4 w-4 text-muted-foreground"/>}
                            {sensor.id === 'strain' && <CircuitBoard className="h-4 w-4 text-muted-foreground"/>}
                          {sensor.name}
                        </TableCell>
                        <TableCell className="text-right">{trackPoint.sensors[sensor.id]} {sensor.unit}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
          <div className="grid auto-rows-max gap-4 md:gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Location Details
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-sm">
                  <p><strong>GPS Coordinates:</strong></p>
                  <p>Latitude: {trackPoint.gps.lat}</p>
                  <p>Longitude: {trackPoint.gps.lng}</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                  <ImageIcon className="h-5 w-5" />
                  Latest Photo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Image
                  alt={`Latest photo of the track point at ${trackPoint.name}`}
                  className="aspect-video w-full rounded-lg object-cover"
                  height="200"
                  src={trackPoint.latestPhotoUrl}
                  width="400"
                  data-ai-hint="train track"
                />
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
