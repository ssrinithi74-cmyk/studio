import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { placeholderImages } from '@/lib/placeholder-images';
import { Info } from 'lucide-react';

type Props = {
  exerciseDescription: string;
};

export function ExerciseCard({ exerciseDescription }: Props) {
  const [name, ...details] = exerciseDescription.split(':');
  const detailsText = details.join(':').trim();

  // A simple way to find a matching image
  const exerciseImageId = name.trim().toLowerCase().replace(/\s+/g, '-');
  const image = placeholderImages.find(img => img.id === exerciseImageId) || placeholderImages.find(img => img.id === 'default-exercise');

  return (
    <Card className="flex flex-col">
      {image && (
        <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
          <Image
            src={image.imageUrl}
            alt={`Demonstration of ${name}`}
            fill
            className="object-cover"
            data-ai-hint={image.imageHint}
          />
        </div>
      )}
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">{name.trim()}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1">
        <p className="text-muted-foreground">{detailsText}</p>
      </CardContent>
      <CardFooter>
         <button className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
            <Info className="size-4" />
            <span>View Details</span>
         </button>
      </CardFooter>
    </Card>
  );
}
