'use server';

import {
  generatePortfolioSuggestions,
  type GeneratePortfolioSuggestionsInput,
  type GeneratePortfolioSuggestionsOutput,
} from '@/ai/flows/generate-portfolio-suggestions';
import { z } from 'zod';

const formSchema = z.object({
  name: z.string(),
  address: z.string(),
  educationalInfo: z.string(),
  skills: z.string(),
  workExperience: z.string(),
  achievements: z.string(),
  certifications: z.string(),
});

type SuggestionsResult =
  | { success: true; data: GeneratePortfolioSuggestionsOutput }
  | { success: false; error: string };

export async function getAISuggestions(
  input: GeneratePortfolioSuggestionsInput
): Promise<SuggestionsResult> {
  const parsedInput = formSchema.safeParse(input);

  if (!parsedInput.success) {
    return { success: false, error: 'Invalid input.' };
  }

  try {
    const suggestions = await generatePortfolioSuggestions(parsedInput.data);
    return { success: true, data: suggestions };
  } catch (error) {
    console.error('Error generating AI suggestions:', error);
    return { success: false, error: 'Failed to generate suggestions. Please try again.' };
  }
}
