import { Header } from '@/components/layout/header';
import { WorkoutGenerator } from '@/components/workout/workout-generator';

export default function WorkoutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="AI Workout Generator" />
      <main className="flex-1 p-4 md:p-8">
        <WorkoutGenerator />
      </main>
    </div>
  );
}
