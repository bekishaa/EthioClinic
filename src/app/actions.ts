"use server";

import { predictLowStock, type PredictLowStockInput } from '@/ai/flows/low-stock-prediction';

export async function getLowStockPrediction(input: PredictLowStockInput) {
  try {
    const result = await predictLowStock(input);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { success: false, error: `Failed to get prediction: ${errorMessage}` };
  }
}
