'use server';

import {
  generateWorkoutPlan as genWorkout,
  type WorkoutPlanInput,
} from '@/ai/flows/generate-personalized-workout-plan';
import {
  provideRealTimeFormFeedback as genFeedback,
  type ProvideRealTimeFormFeedbackInput,
} from '@/ai/flows/provide-real-time-form-feedback';
import { z } from 'zod';

const workoutSchema = z.object({
  fitnessGoal: z.string().min(3),
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  availableEquipment: z.string(),
  workoutDuration: z.number().min(10).max(120),
});

export async function generateWorkoutPlan(input: WorkoutPlanInput) {
  try {
    const validatedInput = workoutSchema.parse(input);
    const result = await genWorkout(validatedInput);
    return { success: true, data: result };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate workout plan.' };
  }
}

const feedbackSchema = z.object({
    videoDataUri: z.string().startsWith('data:video/webm;base64,'),
    exerciseName: z.string().min(3),
    fitnessLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']),
});

export async function provideRealTimeFormFeedback(
  input: ProvideRealTimeFormFeedbackInput
) {
    try {
        const validatedInput = feedbackSchema.parse(input);
        const result = await genFeedback(validatedInput);
        return { success: true, data: result };
    } catch (error) {
        console.error(error);
        return { success: false, error: 'Failed to analyze video.' };
    }
}
