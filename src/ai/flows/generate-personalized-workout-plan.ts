'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized daily workout plans based on user inputs such as fitness goals, current fitness level, and available equipment.
 *
 * The file exports:
 *   - `generateWorkoutPlan`: An async function that takes `WorkoutPlanInput` and returns a `WorkoutPlanOutput`.
 *   - `WorkoutPlanInput`: The TypeScript type definition for the input schema.
 *   - `WorkoutPlanOutput`: The TypeScript type definition for the output schema.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkoutPlanInputSchema = z.object({
  fitnessGoal: z
    .string()
    .describe(
      'The user fitness goal, e.g., weight loss, muscle gain, general fitness.'
    ),
  fitnessLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe('The user current fitness level.'),
  availableEquipment: z
    .string()
    .describe(
      'A comma separated list of equipment available to the user, e.g., dumbbells, resistance bands, treadmill. If no equipment is available, specify \'none\'.' 
    ),
  workoutDuration: z
    .number()
    .describe(
      'The workout duration in minutes, e.g. 30, 45, or 60 minutes. Only give workout plans that will fit in this time duration.'
    ),
});
export type WorkoutPlanInput = z.infer<typeof WorkoutPlanInputSchema>;

const WorkoutPlanOutputSchema = z.object({
  workoutPlan: z
    .string()
    .describe(
      'A personalized daily workout plan as a string including a list of exercises, sets, reps, and rest times, along with warm-up and cool-down suggestions.  Make sure that the plan duration is no more than the workoutDuration in the input.'
    ),
});
export type WorkoutPlanOutput = z.infer<typeof WorkoutPlanOutputSchema>;

export async function generateWorkoutPlan(
  input: WorkoutPlanInput
): Promise<WorkoutPlanOutput> {
  return generateWorkoutPlanFlow(input);
}

const workoutPlanPrompt = ai.definePrompt({
  name: 'workoutPlanPrompt',
  input: {schema: WorkoutPlanInputSchema},
  output: {schema: WorkoutPlanOutputSchema},
  prompt: `You are a personal trainer who creates personalized daily workout plans based on a user fitness goal, fitness level, available equipment, and desired workout duration.  Make sure that the plan duration is no more than the workoutDuration in the input.  The plan should include warm-up and cool-down suggestions.

Fitness Goal: {{{fitnessGoal}}}
Fitness Level: {{{fitnessLevel}}}
Available Equipment: {{{availableEquipment}}}
Workout Duration: {{{workoutDuration}}} minutes.

Workout Plan:`,
});

const generateWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'generateWorkoutPlanFlow',
    inputSchema: WorkoutPlanInputSchema,
    outputSchema: WorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await workoutPlanPrompt(input);
    return output!;
  }
);
