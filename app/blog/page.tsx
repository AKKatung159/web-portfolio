import React from 'react';
import Link from 'next/link';
import { getSortedPostsData } from '@/lib/blog';
import WoodenPanel from '@/app/components/WoodenPanel';

export default function BlogListing() {
  const posts = getSortedPostsData();

  return (
    <div className="flex flex-col gap-12 py-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-pixel text-primary">Farm Journal 📖</h1>
        <p className="text-text-muted text-lg">Tales of code, coffee, and construction.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <WoodenPanel className="h-full hover:-translate-y-1 transition-transform cursor-pointer">
              <div className="space-y-4">
                <span className="text-xs font-pixel text-text-muted uppercase tracking-tighter">
                  {post.date}
                </span>
                <h2 className="text-xl font-bold font-pixel text-primary">{post.title}</h2>
                <p className="text-text-primary text-sm line-clamp-3">
                  {post.description}
                </p>
                <div className="pt-4 flex items-center gap-2 text-primary font-pixel text-[10px]">
                  Read More <span>→</span>
                </div>
              </div>
            </WoodenPanel>
          </Link>
        ))}
      </div>
    </div>
  );
}
