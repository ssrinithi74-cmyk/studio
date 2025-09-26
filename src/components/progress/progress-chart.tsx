'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { Card } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';

const chartData = [
  { week: 'Week 1', workouts: 3 },
  { week: 'Week 2', workouts: 5 },
  { week: 'Week 3', workouts: 4 },
  { week: 'Week 4', workouts: 2 },
  { week: 'Week 5', workouts: 4 },
  { week: 'Week 6', workouts: 1 },
];

const chartConfig = {
    workouts: {
        label: "Workouts",
        color: "hsl(var(--primary))",
    },
};

export function ProgressChart() {
  // NOTE: In a real app, you would fetch this data and manage it with state.
  // For this example, we'll use static data.
  return (
    <div className="h-[350px] w-full">
        <ChartContainer config={chartConfig} className="w-full h-full">
            <BarChart accessibilityLayer data={chartData}>
                <XAxis
                    dataKey="week"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    stroke="hsl(var(--foreground))"
                    />
                <YAxis
                    tickLine={false}
                    axisLine={false}
                    stroke="hsl(var(--foreground))"
                    tickMargin={10}
                    allowDecimals={false}
                />
                <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent indicator="dot" />}
                />
                <Bar dataKey="workouts" fill="var(--color-workouts)" radius={4} />
            </BarChart>
        </ChartContainer>
    </div>
  );
}
