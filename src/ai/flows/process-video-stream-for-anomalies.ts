'use server';
/**
 * @fileOverview An AI agent that processes video streams to detect track anomalies.
 *
 * - processVideoStreamForAnomalies - A function that handles the video stream processing and anomaly detection.
 * - ProcessVideoStreamInput - The input type for the processVideoStreamForAnomalies function.
 * - ProcessVideoStreamOutput - The return type for the processVideoStreamForAnomalies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProcessVideoStreamInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      'A video stream, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected description
    ),
  trainNumber: z.string().describe('The train number associated with the video stream.'),
});
export type ProcessVideoStreamInput = z.infer<typeof ProcessVideoStreamInputSchema>;

const ProcessVideoStreamOutputSchema = z.object({
  anomaliesDetected: z
    .boolean()
    .describe('Whether or not anomalies were detected in the video stream.'),
  anomalyDescription: z.string().describe('A description of the anomalies detected.'),
});
export type ProcessVideoStreamOutput = z.infer<typeof ProcessVideoStreamOutputSchema>;

export async function processVideoStreamForAnomalies(
  input: ProcessVideoStreamInput
): Promise<ProcessVideoStreamOutput> {
  return processVideoStreamForAnomaliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'processVideoStreamForAnomaliesPrompt',
  input: {schema: ProcessVideoStreamInputSchema},
  output: {schema: ProcessVideoStreamOutputSchema},
  prompt: `You are an expert in analyzing railway track video streams for anomalies.

You will analyze the video stream from train {{{trainNumber}}} to identify any potential track issues.

Use the following video stream data to perform the anomaly detection.

Video Stream: {{media url=videoDataUri}}

Based on your analysis, determine if any anomalies are present in the video stream. Provide a description of the anomalies detected, if any.  Focus on anomalies which can be detected via video such as obstructions, track damage, etc.  Return false for anomaliesDetected if the track appears normal in the video.
`,
});

const processVideoStreamForAnomaliesFlow = ai.defineFlow(
  {
    name: 'processVideoStreamForAnomaliesFlow',
    inputSchema: ProcessVideoStreamInputSchema,
    outputSchema: ProcessVideoStreamOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
