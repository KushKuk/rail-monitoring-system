'use client';

import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip as RechartsTooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Sensor, TrackPoint } from '@/lib/types';

interface SensorDataChartProps {
  trackPoint: TrackPoint;
  sensors: Sensor[];
  initialSensorId: string;
}

export function SensorDataChart({ trackPoint, sensors, initialSensorId }: SensorDataChartProps) {
  const [selectedSensorId, setSelectedSensorId] = useState(initialSensorId);

  const selectedSensor = sensors.find((s) => s.id === selectedSensorId);
  const sensorHistory = trackPoint.sensorHistory[selectedSensorId] || [];

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="font-headline text-2xl">Sensor Data</CardTitle>
        <Select onValueChange={setSelectedSensorId} defaultValue={selectedSensorId}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select a sensor" />
          </SelectTrigger>
          <SelectContent>
            {sensors.map((sensor) => (
              <SelectItem key={sensor.id} value={sensor.id}>
                {sensor.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sensorHistory}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="timestamp"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                unit={selectedSensor?.unit}
              />
              <RechartsTooltip
                cursor={{ fill: 'hsla(var(--muted))' }}
                contentStyle={{
                  backgroundColor: 'hsl(var(--background))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                }}
                labelStyle={{ fontWeight: 'bold' }}
                formatter={(value) => [`${value} ${selectedSensor?.unit}`, selectedSensor?.name]}
              />
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
