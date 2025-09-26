'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Button } from '../ui/button';
import { useToast } from '@/hooks/use-toast';
import { PartyPopper } from 'lucide-react';
import { ExerciseCard } from './exercise-card';
import React from 'react';

type Props = {
  plan: string;
};

interface ParsedSection {
  title: string;
  items: string[];
}

export function WorkoutDisplay({ plan }: Props) {
  const { toast } = useToast();

  const handleLogWorkout = () => {
    // In a real app, this would save to a database. We'll use localStorage for now.
    toast({
      title: 'Workout Logged!',
      description: "Great job! Your progress has been updated.",
    });
  };

  const parsedPlan = React.useMemo(() => {
    const lines = plan.split('\n').filter(line => line.trim() !== '');
    const sections: ParsedSection[] = [];
    let currentSection: ParsedSection | null = null;

    lines.forEach(line => {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith('**') && trimmedLine.endsWith('**')) {
        if (currentSection) {
          sections.push(currentSection);
        }
        currentSection = { title: trimmedLine.replace(/\*\*/g, ''), items: [] };
      } else if (currentSection && (trimmedLine.startsWith('- ') || /^\d+\./.test(trimmedLine))) {
        currentSection.items.push(trimmedLine.replace(/^- |^\d+\. /, ''));
      }
    });

    if (currentSection) {
      sections.push(currentSection);
    }
    
    return sections;

  }, [plan]);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
                <CardTitle className="text-2xl">Your Personalized Workout</CardTitle>
                <CardDescription>Follow the plan below for your session.</CardDescription>
            </div>
            <Button onClick={handleLogWorkout} className="w-full md:w-auto">
                <PartyPopper className="mr-2" />
                Mark as Complete & Log
            </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {parsedPlan.map((section, index) => (
          <div key={index} className="space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-primary">{section.title}</h3>
              <Separator className="mt-2" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {section.items.map((item, itemIndex) => (
                <ExerciseCard key={itemIndex} exerciseDescription={item} />
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
