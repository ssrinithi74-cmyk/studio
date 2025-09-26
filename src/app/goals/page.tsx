import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PlusCircle, Target } from 'lucide-react';

const goals = [
    {
        title: "Lose 5kg",
        progress: 40,
        description: "2kg / 5kg lost"
    },
    {
        title: "Workout 4 times a week",
        progress: 75,
        description: "Completed 3 of 4 workouts this week"
    },
    {
        title: "Run a 5k",
        progress: 20,
        description: "Longest run: 1km"
    }
];

export default function GoalsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Your Goals" />
      <main className="flex-1 p-4 md:p-8 space-y-8">
        <Card>
            <CardHeader className="flex-row items-center justify-between">
                <div>
                    <CardTitle>Manage Your Goals</CardTitle>
                    <CardDescription>Set new goals and track your progress towards them.</CardDescription>
                </div>
                <Button className="bg-accent hover:bg-accent/90">
                    <PlusCircle className="mr-2" /> Add New Goal
                </Button>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {goals.map((goal, index) => (
                    <Card key={index}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Target className="text-primary"/>
                                {goal.title}
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Progress value={goal.progress} className="h-2 mb-2"/>
                            <p className="text-sm text-muted-foreground">{goal.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
