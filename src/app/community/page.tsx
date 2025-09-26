import { Header } from '@/components/layout/header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { MessageCircle, ThumbsUp } from 'lucide-react';

const posts = [
    {
        author: { name: 'Alex T.', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d' },
        content: "Just finished my first week with FitJourney! The AI workouts are tough but amazing. Anyone have tips for staying motivated on rest days?",
        likes: 12,
        comments: 4,
        time: '2h ago'
    },
    {
        author: { name: 'Sarah J.', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d' },
        content: "The form feedback tool is a game changer! It corrected my squat form and I can already feel the difference. Highly recommend!",
        likes: 28,
        comments: 9,
        time: '5h ago'
    },
    {
        author: { name: 'Mike R.', avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d' },
        content: "I'm looking for a good protein powder to help with muscle gain. Any suggestions that taste good with water?",
        likes: 5,
        comments: 15,
        time: '1d ago'
    }
]

export default function CommunityPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header title="Community" />
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Share your thoughts</CardTitle>
                    <CardDescription>Ask a question or share your progress with the community.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Textarea placeholder="What's on your mind?" />
                </CardContent>
                <CardFooter>
                    <Button className="ml-auto bg-accent hover:bg-accent/90">Post</Button>
                </CardFooter>
            </Card>

            <div className="space-y-6">
                <h2 className="text-2xl font-semibold">Recent Discussions</h2>
                {posts.map((post, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row gap-4 items-start">
                           <Avatar>
                                <AvatarImage src={post.author.avatar} />
                                <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                           </Avatar>
                           <div>
                                <div className="flex items-center gap-2">
                                    <p className="font-semibold">{post.author.name}</p>
                                    <span className="text-xs text-muted-foreground">&middot; {post.time}</span>
                                </div>
                                <CardDescription>{post.content}</CardDescription>
                           </div>
                        </CardHeader>
                        <CardFooter className="gap-4">
                            <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                                <ThumbsUp className="size-4" /> {post.likes} Likes
                            </Button>
                            <Button variant="ghost" size="sm" className="flex items-center gap-2 text-muted-foreground">
                                <MessageCircle className="size-4" /> {post.comments} Comments
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
      </main>
    </div>
  );
}
