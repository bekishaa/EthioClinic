'use server';

/**
 * @fileOverview Predicts when medical supplies are running low using AI.
 *
 * - predictLowStock - A function that predicts low stock events.
 * - PredictLowStockInput - The input type for the predictLowStock function.
 * - PredictLowStockOutput - The return type for the predictLowStock function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictLowStockInputSchema = z.object({
  supplyName: z.string().describe('The name of the medical supply.'),
  usageHistory: z.string().describe('Historical usage data for the supply, including dates and quantities used.'),
  currentStockLevel: z.number().describe('The current stock level of the supply.'),
  reorderPoint: z.number().describe('The reorder point for the supply.'),
  leadTimeDays: z.number().describe('The lead time in days for reordering the supply.'),
});

export type PredictLowStockInput = z.infer<typeof PredictLowStockInputSchema>;

const PredictLowStockOutputSchema = z.object({
  predictedLowStockDate: z.string().describe('The predicted date when the supply will run low.'),
  confidenceLevel: z.string().describe('The confidence level of the prediction (e.g., high, medium, low).'),
  reasoning: z.string().describe('The AI’s reasoning for the predicted low stock date.'),
  suggestedAction: z.string().describe('A suggested action to take, such as reordering the supply.'),
});

export type PredictLowStockOutput = z.infer<typeof PredictLowStockOutputSchema>;

export async function predictLowStock(input: PredictLowStockInput): Promise<PredictLowStockOutput> {
  return predictLowStockFlow(input);
}

const predictLowStockPrompt = ai.definePrompt({
  name: 'predictLowStockPrompt',
  input: {schema: PredictLowStockInputSchema},
  output: {schema: PredictLowStockOutputSchema},
  prompt: `You are an AI assistant helping a stock manager predict when a medical supply will run low.

  Based on the historical usage data, current stock level, reorder point, and lead time, predict the date when the supply will run low and provide a suggested action.

  Supply Name: {{{supplyName}}}
  Usage History: {{{usageHistory}}}
  Current Stock Level: {{{currentStockLevel}}}
  Reorder Point: {{{reorderPoint}}}
  Lead Time (Days): {{{leadTimeDays}}}

  Reasoning: Explain your reasoning for the predicted low stock date. Include factors such as usage trends and lead time.
  Suggested Action: What action should the stock manager take based on your prediction?

  Output the predicted low stock date, confidence level, reasoning, and suggested action in JSON format.
  Here is the output schema:
  { 
    predictedLowStockDate: string,
    confidenceLevel: string,
    reasoning: string,
    suggestedAction: string
  }
  `,
});

const predictLowStockFlow = ai.defineFlow(
  {
    name: 'predictLowStockFlow',
    inputSchema: PredictLowStockInputSchema,
    outputSchema: PredictLowStockOutputSchema,
  },
  async input => {
    const {output} = await predictLowStockPrompt(input);
    return output!;
  }
);
