import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-sensor-data-for-anomalies.ts';
import '@/ai/flows/identify-hazards-in-photos.ts';
import '@/ai/flows/process-video-stream-for-anomalies.ts';
import '@/ai/flows/detect-track-hazards-in-video-feed.ts';
import '@/ai/flows/identify-anomalies-in-static-photos.ts';