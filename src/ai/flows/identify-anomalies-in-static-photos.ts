// The identify-anomalies-in-static-photos.ts file is used to define the flow for identifying anomalies in static photos of railway tracks.
// It includes the necessary types, schemas, and the Genkit flow definition.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyAnomaliesInStaticPhotosInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a railway track, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The description of the railway track.'),
});
export type IdentifyAnomaliesInStaticPhotosInput = z.infer<typeof IdentifyAnomaliesInStaticPhotosInputSchema>;

const IdentifyAnomaliesInStaticPhotosOutputSchema = z.object({
  anomalies: z
    .array(z.string())
    .describe('An array of anomalies identified in the photo.'),
  confidenceScores: z
    .array(z.number())
    .describe('An array of confidence scores for each identified anomaly.'),
});
export type IdentifyAnomaliesInStaticPhotosOutput = z.infer<typeof IdentifyAnomaliesInStaticPhotosOutputSchema>;

export async function identifyAnomaliesInStaticPhotos(
  input: IdentifyAnomaliesInStaticPhotosInput
): Promise<IdentifyAnomaliesInStaticPhotosOutput> {
  return identifyAnomaliesInStaticPhotosFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyAnomaliesInStaticPhotosPrompt',
  input: {schema: IdentifyAnomaliesInStaticPhotosInputSchema},
  output: {schema: IdentifyAnomaliesInStaticPhotosOutputSchema},
  prompt: `You are an expert in identifying anomalies in railway tracks from static photos.

You will use this information to identify any potential anomalies in the photo.

Description: {{{description}}}
Photo: {{media url=photoDataUri}}

List the anomalies you identify and give a confidence score for each. Return it as a JSON array of strings. Do not explain your reasoning.

Example:
{
  "anomalies": ["Broken rail", "Obstruction on the track"],
  "confidenceScores": [0.95, 0.80]
}
`,
});

const identifyAnomaliesInStaticPhotosFlow = ai.defineFlow(
  {
    name: 'identifyAnomaliesInStaticPhotosFlow',
    inputSchema: IdentifyAnomaliesInStaticPhotosInputSchema,
    outputSchema: IdentifyAnomaliesInStaticPhotosOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
