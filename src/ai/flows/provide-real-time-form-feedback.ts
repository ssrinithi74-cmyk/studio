'use server';
/**
 * @fileOverview An AI agent that provides real-time feedback on exercise form using computer vision.
 *
 * - provideRealTimeFormFeedback - A function that handles the process of providing real-time form feedback.
 * - ProvideRealTimeFormFeedbackInput - The input type for the provideRealTimeFormFeedback function.
 * - ProvideRealTimeFormFeedbackOutput - The return type for the provideRealTimeFormFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideRealTimeFormFeedbackInputSchema = z.object({
  videoDataUri: z
    .string()
    .describe(
      "A video stream of the user performing an exercise, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  exerciseName: z.string().describe('The name of the exercise being performed.'),
  fitnessLevel: z
    .enum(['Beginner', 'Intermediate', 'Advanced'])
    .describe('The fitness level of the user.'),
});
export type ProvideRealTimeFormFeedbackInput = z.infer<
  typeof ProvideRealTimeFormFeedbackInputSchema
>;

const ProvideRealTimeFormFeedbackOutputSchema = z.object({
  feedback: z
    .string()
    .describe(
      'Real-time feedback on the user’s form, including corrections and suggestions for improvement.'
    ),
  overallAssessment: z
    .string()
    .describe('An overall assessment of the user’s form and performance.'),
});
export type ProvideRealTimeFormFeedbackOutput = z.infer<
  typeof ProvideRealTimeFormFeedbackOutputSchema
>;

export async function provideRealTimeFormFeedback(
  input: ProvideRealTimeFormFeedbackInput
): Promise<ProvideRealTimeFormFeedbackOutput> {
  return provideRealTimeFormFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideRealTimeFormFeedbackPrompt',
  input: {schema: ProvideRealTimeFormFeedbackInputSchema},
  output: {schema: ProvideRealTimeFormFeedbackOutputSchema},
  prompt: `You are an expert fitness coach providing real-time feedback on exercise form.

You will analyze the user's video and provide specific feedback on their form, including corrections and suggestions for improvement.

Exercise Name: {{{exerciseName}}}
Fitness Level: {{{fitnessLevel}}}
Video: {{media url=videoDataUri}}

Provide detailed feedback and an overall assessment of the user’s performance. Focus on safety and effectiveness.
`,
});

const provideRealTimeFormFeedbackFlow = ai.defineFlow(
  {
    name: 'provideRealTimeFormFeedbackFlow',
    inputSchema: ProvideRealTimeFormFeedbackInputSchema,
    outputSchema: ProvideRealTimeFormFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
