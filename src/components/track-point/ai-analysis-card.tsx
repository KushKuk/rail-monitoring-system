'use client';

import { useState } from 'react';
import { Wand2, Loader2, AlertTriangle, CheckCircle2, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

import type { TrackPoint } from '@/lib/types';
import { imageUrlToDataUrl } from '@/lib/image-utils';

import { identifyHazardsInPhotos, type IdentifyHazardsInPhotosOutput } from '@/ai/flows/identify-hazards-in-photos';
import { analyzeSensorData, type AnalyzeSensorDataOutput } from '@/ai/flows/analyze-sensor-data-for-anomalies';

interface AiAnalysisCardProps {
  trackPoint: TrackPoint;
}

export function AiAnalysisCard({ trackPoint }: AiAnalysisCardProps) {
  const [photoState, setPhotoState] = useState<{ loading: boolean; result: IdentifyHazardsInPhotosOutput | null }>({ loading: false, result: null });
  const [sensorState, setSensorState] = useState<{ loading: boolean; result: AnalyzeSensorDataOutput | null }>({ loading: false, result: null });
  const { toast } = useToast();

  const handleAnalyzePhoto = async () => {
    setPhotoState({ loading: true, result: null });
    try {
      const photoDataUri = await imageUrlToDataUrl(trackPoint.latestPhotoUrl);
      const result = await identifyHazardsInPhotos({
        photoDataUri,
        description: `Latest photo from track point ${trackPoint.name}`,
      });
      setPhotoState({ loading: false, result });
    } catch (error) {
      console.error('Photo analysis failed:', error);
      toast({
        title: 'Photo Analysis Failed',
        description: 'An error occurred while analyzing the photo.',
        variant: 'destructive',
      });
      setPhotoState({ loading: false, result: null });
    }
  };

  const handleAnalyzeSensors = async () => {
    setSensorState({ loading: true, result: null });
    try {
      const photoDataUri = await imageUrlToDataUrl(trackPoint.latestPhotoUrl);
      const result = await analyzeSensorData({
        sensorData: JSON.stringify(trackPoint.sensors),
        photoDataUri: photoDataUri,
      });
      setSensorState({ loading: false, result });
    } catch (error) {
      console.error('Sensor analysis failed:', error);
      toast({
        title: 'Sensor Analysis Failed',
        description: 'An error occurred while analyzing sensor data.',
        variant: 'destructive',
      });
      setSensorState({ loading: false, result: null });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Bot className="h-6 w-6" />
          AI Anomaly Analysis
        </CardTitle>
        <CardDescription>
          Use AI to analyze the latest data for potential issues.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Photo Analysis Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Photo Hazard Detection</h3>
            <Button onClick={handleAnalyzePhoto} disabled={photoState.loading} size="sm">
              {photoState.loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Analyze Photo
            </Button>
          </div>
          {photoState.result && (
            <Alert variant={photoState.result.hazards.length > 0 ? 'destructive' : 'default'}>
              {photoState.result.hazards.length > 0 ? (
                <AlertTriangle className="h-4 w-4" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
              <AlertTitle>
                {photoState.result.hazards.length > 0 ? 'Hazards Identified' : 'No Hazards Identified'}
              </AlertTitle>
              <AlertDescription>
                {photoState.result.hazards.length > 0 ? (
                  <ul className="list-disc pl-5">
                    {photoState.result.hazards.map((hazard, index) => (
                      <li key={index}>
                        {hazard} (Confidence: {(photoState.result!.confidenceScores[index] * 100).toFixed(0)}%)
                      </li>
                    ))}
                  </ul>
                ) : (
                  'AI analysis of the photo did not find any visual hazards.'
                )}
              </AlertDescription>
            </Alert>
          )}
        </div>

        <Separator />

        {/* Sensor Data Analysis Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-medium">Sensor Data Anomaly Detection</h3>
            <Button onClick={handleAnalyzeSensors} disabled={sensorState.loading} size="sm">
              {sensorState.loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Analyze Sensors
            </Button>
          </div>
          {sensorState.result && (
            <Alert variant={sensorState.result.anomalyDetected ? 'destructive' : 'default'}>
              {sensorState.result.anomalyDetected ? (
                <AlertTriangle className="h-4 w-4" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
              <AlertTitle>
                {sensorState.result.anomalyDetected ? 'Anomaly Detected!' : 'No Anomaly Detected'}
              </AlertTitle>
              <AlertDescription className="space-y-2">
                <p>{sensorState.result.anomalyDescription}</p>
                {sensorState.result.anomalyDetected && (
                    <p><strong>Suggested Action:</strong> {sensorState.result.suggestedAction}</p>
                )}
              </AlertDescription>
            </Alert>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
