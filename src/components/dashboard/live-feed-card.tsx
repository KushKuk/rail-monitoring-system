'use client';

import { useState } from 'react';
import { Video, Loader2, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { imageUrlToDataUrl } from '@/lib/image-utils';
import { processVideoStreamForAnomalies, type ProcessVideoStreamOutput } from '@/ai/flows/process-video-stream-for-anomalies';

export function LiveFeedCard() {
  const [trainNumber, setTrainNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ProcessVideoStreamOutput | null>(null);
  const { toast } = useToast();

  const handleStartFeed = async () => {
    if (!trainNumber) {
      toast({
        title: 'Train Number Required',
        description: 'Please enter a train number to start the live feed.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      // In a real application, we would capture a frame from the video stream.
      // For this demo, we'll use the placeholder image.
      const videoFrameDataUri = await imageUrlToDataUrl('https://picsum.photos/600/338');
      
      const aiResult = await processVideoStreamForAnomalies({
        videoDataUri: videoFrameDataUri,
        trainNumber,
      });

      setResult(aiResult);
    } catch (error) {
      console.error('Error processing video stream:', error);
      toast({
        title: 'Analysis Failed',
        description: 'Could not analyze the video stream. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Live Feed</CardTitle>
        <CardDescription>
          Monitor live video from trains and detect anomalies in real-time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <img
              alt="Live Feed Placeholder"
              className="aspect-video w-full rounded-lg object-cover"
              data-ai-hint="train tracks"
              height="338"
              src="https://picsum.photos/600/338"
              width="600"
            />
          </div>
          <div className="flex flex-col gap-4 sm:w-64">
            <Input 
              placeholder="Enter Train Number" 
              value={trainNumber}
              onChange={(e) => setTrainNumber(e.target.value)}
              disabled={isLoading}
            />
            <Button onClick={handleStartFeed} disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Video className="mr-2 h-4 w-4" />
              )}
              {isLoading ? 'Analyzing...' : 'Start Live Feed'}
            </Button>
            <Accordion type="single" collapsible disabled={isLoading}>
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-sm">Advanced Settings</AccordionTrigger>
                <AccordionContent className="space-y-4 pt-4">
                  <div className="grid gap-2">
                    <Label htmlFor="stream-type" className="text-xs">Stream Type</Label>
                    <select id="stream-type" className="bg-background border border-input rounded-md px-3 py-2 text-sm">
                      <option>Continuous</option>
                      <option>Periodic Refresh</option>
                    </select>
                  </div>
                   <div className="grid gap-2">
                    <Label htmlFor="refresh-interval" className="text-xs">Refresh Interval (s)</Label>
                    <Input id="refresh-interval" type="number" defaultValue="30" />
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
        {result && (
          <div className="mt-4">
            <Alert variant={result.anomaliesDetected ? 'destructive' : 'default'}>
              {result.anomaliesDetected ? <AlertTriangle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
              <AlertTitle>{result.anomaliesDetected ? 'Anomaly Detected!' : 'No Anomalies Detected'}</AlertTitle>
              <AlertDescription>
                {result.anomalyDescription || 'The track appears to be clear and in good condition based on the video feed.'}
              </AlertDescription>
            </Alert>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
