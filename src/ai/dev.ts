import { config } from 'dotenv';
config();

import '@/ai/flows/generate-post-titles.ts';
import '@/ai/flows/curate-blog-feed.ts';
import '@/ai/flows/summarize-posts-for-discovery.ts';