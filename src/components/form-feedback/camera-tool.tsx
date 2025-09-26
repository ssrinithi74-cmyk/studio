'use client';

import { provideRealTimeFormFeedback } from '@/app/lib/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Camera, CheckCircle, Loader2, Video, XCircle } from 'lucide-react';
import React, { useRef, useState, useTransition } from 'react';

type Feedback = {
    feedback: string;
    overallAssessment: string;
};

export function CameraTool() {
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [isRecording, setIsRecording] = useState(false);
  const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [exerciseName, setExerciseName] = useState('');
  const [fitnessLevel, setFitnessLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Beginner');

  const videoRef = useRef<HTMLVideoElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }

      setVideoBlob(null);
      setFeedback(null);
      
      mediaRecorderRef.current = new MediaRecorder(stream, { mimeType: 'video/webm' });
      const chunks: Blob[] = [];
      mediaRecorderRef.current.ondataavailable = (event) => {
        chunks.push(event.data);
      };
      mediaRecorderRef.current.onstop = () => {
        const blob = new Blob(chunks, { type: 'video/webm' });
        setVideoBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };
      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error accessing camera:', error);
      toast({
        variant: 'destructive',
        title: 'Camera Error',
        description: 'Could not access your camera. Please check permissions.',
      });
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const analyzeForm = () => {
    if (!videoBlob || !exerciseName) {
        toast({
            variant: 'destructive',
            title: 'Missing Information',
            description: 'Please record a video and enter the exercise name.',
        });
        return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(videoBlob);
    reader.onloadend = () => {
      const base64data = reader.result as string;
      startTransition(async () => {
        const result = await provideRealTimeFormFeedback({
            videoDataUri: base64data,
            exerciseName,
            fitnessLevel,
        });

        if (result.success && result.data) {
            setFeedback(result.data);
            toast({
                title: 'Analysis Complete!',
                description: "Here's your form feedback.",
            });
        } else {
            toast({
                variant: 'destructive',
                title: 'Analysis Failed',
                description: result.error || 'Could not analyze the video.',
            });
        }
      });
    };
  };

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Record Your Exercise</CardTitle>
          <CardDescription>
            Record a short clip of you performing an exercise. The AI will analyze your form and provide feedback.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="aspect-video bg-muted rounded-lg overflow-hidden flex items-center justify-center">
            <video ref={videoRef} className="w-full h-full object-cover" muted />
            {!isRecording && !videoBlob && (
                <div className="text-center text-muted-foreground">
                    <Camera className="mx-auto size-12" />
                    <p>Your camera view will appear here</p>
                </div>
            )}
            {videoBlob && (
                <div className="text-center text-green-500">
                    <CheckCircle className="mx-auto size-12" />
                    <p>Video ready for analysis!</p>
                </div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="exerciseName">Exercise Name</Label>
                <Input id="exerciseName" value={exerciseName} onChange={(e) => setExerciseName(e.target.value)} placeholder="e.g., Push-up"/>
              </div>
               <div className="space-y-1">
                <Label htmlFor="fitnessLevel">Fitness Level</Label>
                <Select value={fitnessLevel} onValueChange={(v: any) => setFitnessLevel(v)}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Beginner">Beginner</SelectItem>
                        <SelectItem value="Intermediate">Intermediate</SelectItem>
                        <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                </Select>
              </div>
          </div>
          <div className="flex gap-4">
            {!isRecording ? (
              <Button onClick={startRecording} className="w-full">
                <Camera className="mr-2" /> Start Recording
              </Button>
            ) : (
              <Button onClick={stopRecording} variant="destructive" className="w-full">
                <Video className="mr-2" /> Stop Recording
              </Button>
            )}
            <Button onClick={analyzeForm} disabled={isPending || !videoBlob} className="w-full bg-accent hover:bg-accent/90">
                {isPending ? <Loader2 className="mr-2 animate-spin" /> : null}
                Analyze Form
            </Button>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>AI Coach Feedback</CardTitle>
          <CardDescription>Your personalized form analysis will appear here.</CardDescription>
        </CardHeader>
        <CardContent>
            {isPending && (
                <div className="text-center text-muted-foreground py-16">
                    <Loader2 className="mx-auto size-12 animate-spin text-primary" />
                    <p className="mt-4">Analyzing your form...</p>
                </div>
            )}
            {!isPending && !feedback && (
                 <div className="text-center text-muted-foreground py-16">
                    <p>Record and analyze a video to get feedback.</p>
                </div>
            )}
            {feedback && (
                <div className="space-y-6 text-sm">
                    <div>
                        <h3 className="font-semibold text-lg flex items-center gap-2"><CheckCircle className="text-green-500" /> Overall Assessment</h3>
                        <p className="text-muted-foreground mt-1">{feedback.overallAssessment}</p>
                    </div>
                     <div>
                        <h3 className="font-semibold text-lg flex items-center gap-2"><XCircle className="text-red-500" /> Key Feedback & Corrections</h3>
                        <p className="text-muted-foreground mt-1 whitespace-pre-wrap">{feedback.feedback}</p>
                    </div>
                </div>
            )}
        </CardContent>
      </Card>
    </div>
  );
}
