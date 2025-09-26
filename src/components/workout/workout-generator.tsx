'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateWorkoutPlan } from '@/app/lib/actions';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { WorkoutDisplay } from './workout-display';
import { Loader2 } from 'lucide-react';
import type { WorkoutPlanOutput } from '@/ai/flows/generate-personalized-workout-plan';

const formSchema = z.object({
  fitnessGoal: z
    .string({ required_error: 'Please enter a fitness goal.' })
    .min(3, 'Goal must be at least 3 characters.'),
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  availableEquipment: z.string().min(1, 'Please list available equipment or type "none".'),
  workoutDuration: z.number().min(10).max(120),
});

export function WorkoutGenerator() {
  const [isPending, startTransition] = useTransition();
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlanOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fitnessGoal: '',
      fitnessLevel: 'beginner',
      availableEquipment: 'none',
      workoutDuration: 45,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setWorkoutPlan(null);
    startTransition(async () => {
      const result = await generateWorkoutPlan(values);
      if (result.success && result.data) {
        setWorkoutPlan(result.data);
        toast({
          title: 'Workout Generated!',
          description: "Your personalized workout plan is ready.",
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error || 'Could not generate workout plan.',
        });
      }
    });
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Create Your Workout</CardTitle>
          <CardDescription>
            Fill in the details below and our AI will generate a personalized workout plan just for you.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fitnessGoal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Primary Fitness Goal</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Weight loss, muscle gain" {...field} />
                    </FormControl>
                    <FormDescription>What do you want to achieve?</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="fitnessLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fitness Level</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your fitness level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner</SelectItem>
                          <SelectItem value="intermediate">Intermediate</SelectItem>
                          <SelectItem value="advanced">Advanced</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="availableEquipment"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Available Equipment</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Dumbbells, treadmill, or none" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="workoutDuration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Workout Duration: {field.value} minutes</FormLabel>
                    <FormControl>
                      <Slider
                        min={10}
                        max={120}
                        step={5}
                        defaultValue={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" disabled={isPending} className="w-full md:w-auto bg-accent hover:bg-accent/90">
                {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : 'Generate Workout'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isPending && (
        <Card>
          <CardContent className="p-6 text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Our AI is crafting your perfect workout...</p>
          </CardContent>
        </Card>
      )}

      {workoutPlan && <WorkoutDisplay plan={workoutPlan.workoutPlan} />}
    </div>
  );
}
