"use server";

import {
  aiMarketInsightSummary,
  type AIMarketInsightSummaryOutput,
} from "@/ai/flows/ai-market-insight-summary";
import { z } from "zod";

const FormSchema = z.object({
  marketEventDescription: z.string().min(20, {
    message: "Description must be at least 20 characters.",
  }),
});

export type AIState = {
  errors?: {
    marketEventDescription?: string[];
  };
  message?: string | null;
  data?: AIMarketInsightSummaryOutput | null;
};

export async function getMarketInsight(
  prevState: AIState,
  formData: FormData
): Promise<AIState> {
  const validatedFields = FormSchema.safeParse({
    marketEventDescription: formData.get("marketEventDescription"),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: "Invalid input. Failed to generate insights.",
      data: null,
    };
  }

  const { marketEventDescription } = validatedFields.data;

  try {
    const result = await aiMarketInsightSummary({ marketEventDescription });
    return {
      message: "Insights generated successfully.",
      errors: {},
      data: result,
    };
  } catch (error) {
    console.error(error);
    return {
      message: "The AI service is currently unavailable. Please try again later.",
      errors: {},
      data: null,
    };
  }
}
