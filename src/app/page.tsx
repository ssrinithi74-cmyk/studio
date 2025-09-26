import { ArrowRight, Camera, Dumbbell, LineChart } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Header } from '@/components/layout/header';
import { placeholderImages } from '@/lib/placeholder-images';

const features = [
  {
    title: 'AI Workout Generator',
    description: 'Get a personalized workout plan tailored to your goals and equipment.',
    href: '/workout',
    icon: <Dumbbell className="size-8 text-primary" />,
  },
  {
    title: 'Real-time Form Feedback',
    description: 'Use your camera to get AI-powered feedback on your exercise form.',
    href: '/form-feedback',
    icon: <Camera className="size-8 text-primary" />,
  },
  {
    title: 'Track Your Progress',
    description: 'Log your workouts and visualize your journey with charts and stats.',
    href: '/progress',
    icon: <LineChart className="size-8 text-primary" />,
  },
];

export default function DashboardPage() {
  const heroImage = placeholderImages.find((img) => img.id === 'dashboard-hero');

  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Dashboard" />
      <main className="flex-1 p-4 md:p-8">
        <div className="space-y-8">
          <Card className="overflow-hidden">
            <div className="relative h-48 md:h-64 w-full">
              {heroImage && (
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={heroImage.imageHint}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6">
                <h1 className="text-3xl md:text-4xl font-bold text-white">Welcome to FitJourney</h1>
                <p className="text-lg text-white/90 mt-2">Your personalized AI fitness coach.</p>
              </div>
            </div>
          </Card>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader className="flex flex-row items-center gap-4">
                  {feature.icon}
                  <div className="flex-1">
                    <CardTitle>{feature.title}</CardTitle>
                    <CardDescription>{feature.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 flex items-end">
                  <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Link href={feature.href}>
                      Get Started <ArrowRight className="ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>A summary of your latest achievements.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center text-muted-foreground py-8">
                <p>You haven't logged any workouts yet.</p>
                <Button variant="link" asChild>
                  <Link href="/workout">Start your first workout</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
