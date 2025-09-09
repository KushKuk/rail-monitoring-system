'use server';
/**
 * @fileOverview Analyzes sensor data for anomalies using AI.
 *
 * - analyzeSensorData - A function that analyzes sensor data and identifies potential track anomalies.
 * - AnalyzeSensorDataInput - The input type for the analyzeSensorData function.
 * - AnalyzeSensorDataOutput - The return type for the analyzeSensorData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSensorDataInputSchema = z.object({
  sensorData: z.string().describe('A JSON string containing the sensor data to analyze.'),
  photoDataUri: z
    .string()
    .optional()
    .describe(
      "An optional photo of the track, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'"
    ),
});
export type AnalyzeSensorDataInput = z.infer<typeof AnalyzeSensorDataInputSchema>;

const AnalyzeSensorDataOutputSchema = z.object({
  anomalyDetected: z.boolean().describe('Whether an anomaly was detected in the sensor data.'),
  anomalyDescription: z.string().describe('A description of the anomaly, if one was detected.'),
  suggestedAction: z.string().describe('A suggested action to take based on the anomaly, if one was detected.'),
});
export type AnalyzeSensorDataOutput = z.infer<typeof AnalyzeSensorDataOutputSchema>;

export async function analyzeSensorData(input: AnalyzeSensorDataInput): Promise<AnalyzeSensorDataOutput> {
  return analyzeSensorDataFlow(input);
}

const analyzeSensorDataPrompt = ai.definePrompt({
  name: 'analyzeSensorDataPrompt',
  input: {schema: AnalyzeSensorDataInputSchema},
  output: {schema: AnalyzeSensorDataOutputSchema},
  prompt: `You are an AI assistant specializing in analyzing railway track sensor data for anomalies.

  You will receive sensor data as a JSON string and optionally a photo of the track.

  Your task is to determine if there are any potential track anomalies based on the sensor data and photo.

  If an anomaly is detected, provide a description of the anomaly and a suggested action to take.

  If no anomaly is detected, indicate that no anomaly was detected and leave the description and suggested action blank.

  Here is the sensor data:
  {{sensorData}}

  {{#if photoDataUri}}
  Here is a photo of the track:
  {{media url=photoDataUri}}
  {{/if}}
  `,
});

const analyzeSensorDataFlow = ai.defineFlow(
  {
    name: 'analyzeSensorDataFlow',
    inputSchema: AnalyzeSensorDataInputSchema,
    outputSchema: AnalyzeSensorDataOutputSchema,
  },
  async input => {
    try {
      const {output} = await analyzeSensorDataPrompt(input);
      return output!;
    } catch (error) {
      console.error('Error analyzing sensor data:', error);
      return {
        anomalyDetected: false,
        anomalyDescription: 'An error occurred during analysis.',
        suggestedAction: 'Check the logs for more information.',
      };
    }
  }
);
