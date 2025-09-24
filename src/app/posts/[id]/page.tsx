import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { getPostById } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Globe, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PostPage({ params }: { params: { id: string } }) {
  const post = getPostById(params.id);

  if (!post) {
    notFound();
  }

  const formattedDate = format(new Date(post.createdAt), "MMMM d, yyyy");

  return (
    <article className="container mx-auto max-w-3xl py-8 px-4 animate-in fade-in duration-500">
      <div className="mb-6">
        <Button variant="ghost" asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Reflections
          </Link>
        </Button>
      </div>

      <header className="mb-8">
        <div className="flex items-center space-x-2 mb-4">
          <Badge variant={post.isPublic ? "outline" : "secondary"}>
            {post.isPublic ? (
              <Globe className="h-3 w-3 mr-1.5" />
            ) : (
              <Lock className="h-3 w-3 mr-1.5" />
            )}
            {post.isPublic ? "Public" : "Private"}
          </Badge>
        </div>
        <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tighter leading-tight">
          {post.title}
        </h1>
        <div className="flex items-center space-x-3 mt-6 text-lg">
          <Avatar>
            <AvatarImage src={post.authorAvatar} alt={post.authorName} />
            <AvatarFallback>{post.authorName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold">{post.authorName}</p>
            <p className="text-sm text-muted-foreground">{formattedDate}</p>
          </div>
        </div>
      </header>

      {post.imageUrl && (
        <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-8 shadow-lg">
          <Image
            src={post.imageUrl}
            alt={post.title}
            fill
            className="object-cover"
            data-ai-hint="post image"
          />
        </div>
      )}

      {post.videoUrl && (
        <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
          <video controls className="w-full aspect-video">
            <source src={post.videoUrl} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}

      {post.audioUrl && (
        <div className="mb-8">
          <audio controls className="w-full">
            <source src={post.audioUrl} type="audio/mpeg" />
            Your browser does not support the audio element.
          </audio>
        </div>
      )}
      
      <div
        className="prose prose-lg dark:prose-invert max-w-none font-body"
        dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}
      />
    </article>
  );
}
