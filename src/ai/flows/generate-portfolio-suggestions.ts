'use server';

/**
 * @fileOverview AI tool to suggest personalized portfolio content based on skills and experience.
 *
 * - generatePortfolioSuggestions - A function that generates portfolio suggestions.
 * - GeneratePortfolioSuggestionsInput - The input type for the generatePortfolioSuggestions function.
 * - GeneratePortfolioSuggestionsOutput - The return type for the generatePortfolioSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePortfolioSuggestionsInputSchema = z.object({
  name: z.string().describe('The name of the student.'),
  address: z.string().describe('The address of the student.'),
  educationalInfo: z.string().describe('The educational information of the student, including degrees, institutions, and dates of attendance.'),
  skills: z.string().describe('The skills of the student, including technical and soft skills.'),
  workExperience: z.string().describe('The work experience of the student, including job titles, company names, and responsibilities.'),
  achievements: z.string().describe('The achievements of the student.'),
  certifications: z.string().describe('The certifications of the student.'),
});
export type GeneratePortfolioSuggestionsInput = z.infer<typeof GeneratePortfolioSuggestionsInputSchema>;

const GeneratePortfolioSuggestionsOutputSchema = z.object({
  profileSuggestion: z.string().describe('Suggested content for the profile section.'),
  educationSuggestion: z.string().describe('Suggested content for the education section.'),
  skillsSuggestion: z.string().describe('Suggested content for the skills section.'),
  experienceSuggestion: z.string().describe('Suggested content for the experience section.'),
  achievementsSuggestion: z.string().describe('Suggested content for the achievements section.'),
  certificationsSuggestion: z.string().describe('Suggested content for the certifications section.'),
});
export type GeneratePortfolioSuggestionsOutput = z.infer<typeof GeneratePortfolioSuggestionsOutputSchema>;

export async function generatePortfolioSuggestions(
  input: GeneratePortfolioSuggestionsInput
): Promise<GeneratePortfolioSuggestionsOutput> {
  return generatePortfolioSuggestionsFlow(input);
}

const generatePortfolioSuggestionsPrompt = ai.definePrompt({
  name: 'generatePortfolioSuggestionsPrompt',
  input: {schema: GeneratePortfolioSuggestionsInputSchema},
  output: {schema: GeneratePortfolioSuggestionsOutputSchema},
  prompt: `You are an AI portfolio assistant that reviews a student's information and provides suggestions for each portfolio section.

  Name: {{{name}}}
  Address: {{{address}}}
  Educational Information: {{{educationalInfo}}}
  Skills: {{{skills}}}
  Work Experience: {{{workExperience}}}
  Achievements: {{{achievements}}}
  Certifications: {{{certifications}}}

  Generate suggestions for the following sections:
  - profileSuggestion: Suggest content for the profile section, highlighting key information and achievements.
  - educationSuggestion: Suggest content for the education section, detailing degrees, institutions, and dates.
  - skillsSuggestion: Suggest content for the skills section, showcasing technical and soft skills with proficiency levels.
  - experienceSuggestion: Suggest content for the experience section, presenting work history with job titles, company names, and responsibilities.
  - achievementsSuggestion: Suggest content for the achievements section, highlighting notable accomplishments.
  - certificationsSuggestion: Suggest content for the certifications section, listing relevant certifications.
`,
});

const generatePortfolioSuggestionsFlow = ai.defineFlow(
  {
    name: 'generatePortfolioSuggestionsFlow',
    inputSchema: GeneratePortfolioSuggestionsInputSchema,
    outputSchema: GeneratePortfolioSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await generatePortfolioSuggestionsPrompt(input);
    return output!;
  }
);
