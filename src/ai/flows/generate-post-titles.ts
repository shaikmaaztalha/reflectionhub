'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating blog post titles based on a given prompt.
 *
 * - generatePostTitles - A function that takes a prompt and returns a list of suggested titles.
 * - GeneratePostTitlesInput - The input type for the generatePostTitles function.
 * - GeneratePostTitlesOutput - The return type for the generatePostTitles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePostTitlesInputSchema = z.object({
  prompt: z
    .string()
    .describe('A prompt describing the content of the blog post.'),
});
export type GeneratePostTitlesInput = z.infer<typeof GeneratePostTitlesInputSchema>;

const GeneratePostTitlesOutputSchema = z.object({
  titles: z
    .array(z.string())
    .describe('An array of suggested titles for the blog post.'),
});
export type GeneratePostTitlesOutput = z.infer<typeof GeneratePostTitlesOutputSchema>;

export async function generatePostTitles(input: GeneratePostTitlesInput): Promise<GeneratePostTitlesOutput> {
  return generatePostTitlesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePostTitlesPrompt',
  input: {schema: GeneratePostTitlesInputSchema},
  output: {schema: GeneratePostTitlesOutputSchema},
  prompt: `You are a blog title generator. Given the following blog post description, generate 5 catchy titles:

{{prompt}}`,
});

const generatePostTitlesFlow = ai.defineFlow(
  {
    name: 'generatePostTitlesFlow',
    inputSchema: GeneratePostTitlesInputSchema,
    outputSchema: GeneratePostTitlesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
