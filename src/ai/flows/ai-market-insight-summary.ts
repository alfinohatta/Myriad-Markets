'use server';
/**
 * @fileOverview Provides AI-powered market insights for complex market events.
 *
 * - aiMarketInsightSummary - A function that generates a concise summary and key influencing factors for a given market event.
 * - AIMarketInsightSummaryInput - The input type for the aiMarketInsightSummary function.
 * - AIMarketInsightSummaryOutput - The return type for the aiMarketInsightSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIMarketInsightSummaryInputSchema = z.object({
  marketEventDescription: z
    .string()
    .describe(
      'A detailed description of the market event for which insights are requested.'
    ),
});
export type AIMarketInsightSummaryInput = z.infer<
  typeof AIMarketInsightSummaryInputSchema
>;

const AIMarketInsightSummaryOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the market event.'),
  keyInfluencingFactors: z
    .array(z.string())
    .describe('A list of key factors influencing the market event.'),
});
export type AIMarketInsightSummaryOutput = z.infer<
  typeof AIMarketInsightSummaryOutputSchema
>;

export async function aiMarketInsightSummary(
  input: AIMarketInsightSummaryInput
): Promise<AIMarketInsightSummaryOutput> {
  return aiMarketInsightSummaryFlow(input);
}

const aiMarketInsightSummaryPrompt = ai.definePrompt({
  name: 'aiMarketInsightSummaryPrompt',
  input: {schema: AIMarketInsightSummaryInputSchema},
  output: {schema: AIMarketInsightSummaryOutputSchema},
  prompt: `You are an expert financial analyst. Your task is to analyze the provided market event and generate a concise summary along with a list of key influencing factors. Focus on providing actionable insights to help a user make informed trading decisions.

Market Event: {{{marketEventDescription}}}`,
});

const aiMarketInsightSummaryFlow = ai.defineFlow(
  {
    name: 'aiMarketInsightSummaryFlow',
    inputSchema: AIMarketInsightSummaryInputSchema,
    outputSchema: AIMarketInsightSummaryOutputSchema,
  },
  async (input) => {
    const {output} = await aiMarketInsightSummaryPrompt(input);
    return output!;
  }
);
