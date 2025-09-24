export type Post = {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  createdAt: string;
  isPublic: boolean;
  imageUrl?: string;
  videoUrl?: string;
  audioUrl?: string;
};

export type User = {
  id: string;
  name: string;
  avatar: string;
};

const users: User[] = [
  { id: "user-1", name: "Alex Doe", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
  { id: "user-2", name: "Jane Smith", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e" },
];

const posts: Post[] = [
  {
    id: "post-1",
    title: "First Steps into the Void",
    content: "Today marks a new beginning. I've decided to document my journey, my thoughts, my fleeting moments of clarity and confusion. The screen is a blank canvas, much like the future. There's a certain terror in that, but also a profound sense of freedom. Let's see where this path leads. I'm adding an image to remember this moment.",
    authorId: "user-1",
    authorName: "Alex Doe",
    authorAvatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    createdAt: "2024-05-20T14:30:00Z",
    isPublic: true,
    imageUrl: "https://picsum.photos/seed/reflection1/1200/800",
  },
  {
    id: "post-2",
    title: "A Private Note on Patience",
    content: "Patience is a virtue I've always struggled with. It feels like waiting for a train that may never arrive. But today, a small victory. I sat with a difficult problem, resisted the urge to give up, and slowly, the solution unraveled. It wasn't a flash of insight, but a quiet, persistent untangling. This is a private note to my future self: remember this feeling.",
    authorId: "user-1",
    authorName: "Alex Doe",
    authorAvatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    createdAt: "2024-05-21T09:00:00Z",
    isPublic: false,
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    id: "post-3",
    title: "City Rhythms",
    content: "The city has its own pulse. I recorded a short video today, trying to capture the organized chaos of the evening commute. The blur of headlights, the distant wail of a siren, the murmur of a thousand conversations. It's a symphony of human endeavor. I find it strangely calming. Sharing this snippet of my world with everyone.",
    authorId: "user-2",
    authorName: "Jane Smith",
    authorAvatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e",
    createdAt: "2024-05-22T18:00:00Z",
    isPublic: true,
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    imageUrl: "https://picsum.photos/seed/reflection4/1200/800",
  },
    {
    id: "post-4",
    title: "On Reading and Solitude",
    content: "Finished a novel today that left me breathless. It's in these moments, surrounded by the quiet company of books, that I feel most myself. The world outside fades away, and I'm free to wander through someone else's imagination. It's a form of travel that requires no luggage, only an open mind. This reflection is public, for all the book lovers out there.",
    authorId: "user-1",
    authorName: "Alex Doe",
    authorAvatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d",
    createdAt: "2024-05-23T11:45:00Z",
    isPublic: true,
    imageUrl: "https://picsum.photos/seed/reflection3/1200/800",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    id: "post-5",
    title: "A Recipe for Disaster (and Laughter)",
    content: "Attempted to bake a sourdough bread today. The result was... humbling. A flat, dense, and slightly burnt disc of what can only be described as 'carb-rock'. But the process was filled with laughter and flour in places I didn't know flour could go. Not every endeavor needs to be a success to be worthwhile. This one is staying private, for my eyes only!",
    authorId: "user-2",
    authorName: "Jane Smith",
    authorAvatar: "https://i.pravatar.cc/150?u=a042581f4e29026704e",
    createdAt: "2024-05-24T16:20:00Z",
    isPublic: false,
  },
];

export function getPosts() {
  return posts;
}

export function getPublicPosts() {
  return posts.filter((post) => post.isPublic);
}

export function getPostsForUser(userId: string) {
  return posts.filter((post) => post.authorId === userId);
}

export function getPostById(postId: string) {
  return posts.find((post) => post.id === postId);
}
