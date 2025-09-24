import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import { Globe, Image as ImageIcon, Lock, Mic, Video } from "lucide-react";

import type { Post } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "./ui/badge";

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  const timeAgo = formatDistanceToNow(new Date(post.createdAt), { addSuffix: true });

  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <Link href={`/posts/${post.id}`} className="block">
        <CardHeader>
          <CardTitle className="font-headline text-2xl tracking-tight">{post.title}</CardTitle>
          <CardDescription className="flex items-center pt-2">
            <Avatar className="h-6 w-6 mr-2">
              <AvatarImage src={post.authorAvatar} alt={post.authorName} />
              <AvatarFallback>{post.authorName.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{post.authorName} &middot; {timeAgo}</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-foreground/80 line-clamp-3">
            {post.content}
          </p>
        </CardContent>
      </Link>
      <CardFooter className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-muted-foreground">
          {post.imageUrl && <ImageIcon className="h-4 w-4" />}
          {post.videoUrl && <Video className="h-4 w-4" />}
          {post.audioUrl && <Mic className="h-4 w-4" />}
        </div>
        <Badge variant={post.isPublic ? "outline" : "secondary"}>
          {post.isPublic ? (
            <Globe className="h-3 w-3 mr-1.5" />
          ) : (
            <Lock className="h-3 w-3 mr-1.5" />
          )}
          {post.isPublic ? "Public" : "Private"}
        </Badge>
      </CardFooter>
    </Card>
  );
}
