'use server';

/**
 * @fileOverview AI-curated blog feed based on user interests and reading history.
 *
 * - curateBlogFeed - A function that generates a curated feed of blog posts.
 * - CurateBlogFeedInput - The input type for the curateBlogFeed function.
 * - CurateBlogFeedOutput - The return type for the curateBlogFeed function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CurateBlogFeedInputSchema = z.object({
  userInterests: z
    .string()
    .describe('A comma-separated list of the user interests.'),
  readingHistory: z
    .string()
    .describe('A summary of the user reading history.'),
  blogPosts: z.array(z.string()).describe('A list of public blog posts.'),
});
export type CurateBlogFeedInput = z.infer<typeof CurateBlogFeedInputSchema>;

const CurateBlogFeedOutputSchema = z.object({
  curatedFeed: z
    .array(z.string())
    .describe('A curated list of blog posts based on user interests.'),
});
export type CurateBlogFeedOutput = z.infer<typeof CurateBlogFeedOutputSchema>;

export async function curateBlogFeed(input: CurateBlogFeedInput): Promise<CurateBlogFeedOutput> {
  return curateBlogFeedFlow(input);
}

const prompt = ai.definePrompt({
  name: 'curateBlogFeedPrompt',
  input: {
    schema: CurateBlogFeedInputSchema,
  },
  output: {
    schema: CurateBlogFeedOutputSchema,
  },
  prompt: `You are a blog feed curator. You will generate a curated feed of blog posts based on the user interests and reading history.

User interests: {{{userInterests}}}
Reading history: {{{readingHistory}}}
Blog posts: {{{blogPosts}}}

Curated feed:`,
});

const curateBlogFeedFlow = ai.defineFlow(
  {
    name: 'curateBlogFeedFlow',
    inputSchema: CurateBlogFeedInputSchema,
    outputSchema: CurateBlogFeedOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
