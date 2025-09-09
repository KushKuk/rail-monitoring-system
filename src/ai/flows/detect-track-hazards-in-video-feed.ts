// The detect-track-hazards-in-video-feed.ts file is used to define the flow for detecting hazards in a video feed.
// It includes the necessary types, schemas, and the Genkit flow definition.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectTrackHazardsInVideoFeedInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      'A video stream, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected description
    ),
  trainNumber: z.string().describe('The train number associated with the video stream.'),
});
export type DetectTrackHazardsInVideoFeedInput = z.infer<typeof DetectTrackHazardsInVideoFeedInputSchema>;

const DetectTrackHazardsInVideoFeedOutputSchema = z.object({
  hazards: z
    .array(z.string())
    .describe('An array of hazards identified in the video feed.'),
  confidenceScores: z
    .array(z.number())
    .describe('An array of confidence scores for each identified hazard.'),
});
export type DetectTrackHazardsInVideoFeedOutput = z.infer<typeof DetectTrackHazardsInVideoFeedOutputSchema>;

export async function detectTrackHazardsInVideoFeed(
  input: DetectTrackHazardsInVideoFeedInput
): Promise<DetectTrackHazardsInVideoFeedOutput> {
  return detectTrackHazardsInVideoFeedFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectTrackHazardsInVideoFeedPrompt',
  input: {schema: DetectTrackHazardsInVideoFeedInputSchema},
  output: {schema: DetectTrackHazardsInVideoFeedOutputSchema},
  prompt: `You are an expert in identifying hazards in railway tracks from video feeds.

You will analyze the video stream from train {{{trainNumber}}} to identify any potential track hazards.

Use the following video stream data to perform the hazard detection.

Video Stream: {{media url=videoDataUri}}

List the hazards you identify and give a confidence score for each. Return it as a JSON array of strings. Do not explain your reasoning.

Example:
{
  "hazards": ["Broken rail", "Obstruction on the track"],
  "confidenceScores": [0.95, 0.80]
}
`,
});

const detectTrackHazardsInVideoFeedFlow = ai.defineFlow(
  {
    name: 'detectTrackHazardsInVideoFeedFlow',
    inputSchema: DetectTrackHazardsInVideoFeedInputSchema,
    outputSchema: DetectTrackHazardsInVideoFeedOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
