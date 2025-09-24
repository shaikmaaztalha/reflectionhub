'use server';

/**
 * @fileOverview Summarizes a user's blog posts for discoverability by other users.
 *
 * - summarizePostsForDiscovery - A function that generates summaries for a collection of blog posts.
 * - SummarizePostsInput - The input type for the summarizePostsForDiscovery function, an array of blog post contents.
 * - SummarizePostsOutput - The return type for the summarizePostsForDiscovery function, an array of summaries.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePostsInputSchema = z.array(
  z.object({
    title: z.string().describe('The title of the blog post.'),
    content: z.string().describe('The main text content of the blog post.'),
  })
);
export type SummarizePostsInput = z.infer<typeof SummarizePostsInputSchema>;

const SummarizePostsOutputSchema = z.array(
  z.string().describe('A short summary of the blog post for discovery purposes.')
);
export type SummarizePostsOutput = z.infer<typeof SummarizePostsOutputSchema>;

export async function summarizePostsForDiscovery(
  input: SummarizePostsInput
): Promise<SummarizePostsOutput> {
  return summarizePostsFlow(input);
}

const summarizePostsPrompt = ai.definePrompt({
  name: 'summarizePostsPrompt',
  input: {schema: SummarizePostsInputSchema},
  output: {schema: SummarizePostsOutputSchema},
  prompt: `You are an expert blog post summarizer, creating very short summaries that will help other users discover content that is relevant to them.

For each blog post provided, create a single-sentence summary highlighting the main topic and key points.

Blog Posts:
{{#each this}}
Title: {{this.title}}
Content: {{this.content}}
---
{{/each}}

Summaries:
{{#each this}}
- {{summarize this}}
{{/each}}`,
});

const summarizePostsFlow = ai.defineFlow(
  {
    name: 'summarizePostsFlow',
    inputSchema: SummarizePostsInputSchema,
    outputSchema: SummarizePostsOutputSchema,
  },
  async input => {
    // Need to convert input (array of blog post objects) to array of summaries.
    const {output} = await summarizePostsPrompt(input);
    return output!;
  }
);
