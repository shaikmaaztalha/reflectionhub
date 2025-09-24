import Link from "next/link";
import { PlusCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import PostCard from "@/components/post-card";
import { getPostsForUser } from "@/lib/mock-data";

export default function MyReflectionsPage() {
  // In a real application, you would get the current user's ID from an auth session.
  const currentUserId = "user-1";
  const userPosts = getPostsForUser(currentUserId);

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4 animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-headline font-bold">My Reflections</h1>
        <Button asChild>
          <Link href="/new-post">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Reflection
          </Link>
        </Button>
      </div>

      {userPosts.length > 0 ? (
        <div className="space-y-6">
          {userPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed rounded-lg">
          <h2 className="text-xl font-semibold text-muted-foreground">No reflections yet.</h2>
          <p className="text-muted-foreground mt-2">Start by writing your first reflection.</p>
          <Button asChild className="mt-4">
            <Link href="/new-post">
              <PlusCircle className="mr-2 h-4 w-4" />
              Create Reflection
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
