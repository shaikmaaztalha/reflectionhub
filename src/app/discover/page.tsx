import PostCard from "@/components/post-card";
import { getPublicPosts } from "@/lib/mock-data";

export default function DiscoverPage() {
  const publicPosts = getPublicPosts();

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4 animate-in fade-in duration-500">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-headline font-bold">Discover Reflections</h1>
        <p className="text-muted-foreground mt-2">
          Explore public thoughts and stories from the community.
        </p>
      </div>

      {publicPosts.length > 0 ? (
        <div className="space-y-6">
          {publicPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed rounded-lg">
          <h2 className="text-xl font-semibold text-muted-foreground">It's quiet out here.</h2>
          <p className="text-muted-foreground mt-2">No public reflections have been shared yet.</p>
        </div>
      )}
    </div>
  );
}
