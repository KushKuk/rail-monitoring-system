// The identify-hazards-in-photos.ts file is used to define the flow for identifying hazards in static photos of railway tracks.
// It includes the necessary types, schemas, and the Genkit flow definition.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyHazardsInPhotosInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a railway track, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  description: z.string().describe('The description of the railway track.'),
});
export type IdentifyHazardsInPhotosInput = z.infer<typeof IdentifyHazardsInPhotosInputSchema>;

const IdentifyHazardsInPhotosOutputSchema = z.object({
  hazards: z
    .array(z.string())
    .describe('An array of hazards identified in the photo.'),
  confidenceScores: z
    .array(z.number())
    .describe('An array of confidence scores for each identified hazard.'),
});
export type IdentifyHazardsInPhotosOutput = z.infer<typeof IdentifyHazardsInPhotosOutputSchema>;

export async function identifyHazardsInPhotos(
  input: IdentifyHazardsInPhotosInput
): Promise<IdentifyHazardsInPhotosOutput> {
  return identifyHazardsInPhotosFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyHazardsInPhotosPrompt',
  input: {schema: IdentifyHazardsInPhotosInputSchema},
  output: {schema: IdentifyHazardsInPhotosOutputSchema},
  prompt: `You are an expert in identifying hazards in railway tracks.

You will use this information to identify any potential hazards in the photo.

Description: {{{description}}}
Photo: {{media url=photoDataUri}}

List the hazards you identify and give a confidence score for each. Return it as a JSON array of strings. Do not explain your reasoning.

Example:
{
  "hazards": ["Broken rail", "Obstruction on the track"],
  "confidenceScores": [0.95, 0.80]
}
`,
});

const identifyHazardsInPhotosFlow = ai.defineFlow(
  {
    name: 'identifyHazardsInPhotosFlow',
    inputSchema: IdentifyHazardsInPhotosInputSchema,
    outputSchema: IdentifyHazardsInPhotosOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
