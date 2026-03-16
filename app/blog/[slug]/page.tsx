import React from 'react';
import ReactMarkdown from 'react-markdown';
import { getPostData, getSortedPostsData } from '@/lib/blog';
import DialogueBox from '@/app/components/DialogueBox';
import Link from 'next/link';

export async function generateStaticParams() {
  const posts = getSortedPostsData();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPost({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const post = getPostData(slug);

  return (
    <div className="max-w-[800px] mx-auto py-12 px-4">
      <Link href="/blog" className="text-primary font-pixel text-xs mb-8 inline-block hover:-translate-x-1 transition-transform">
        ← Back to Journal
      </Link>
      
      <article className="space-y-8">
        <header className="space-y-4">
          <span className="font-pixel text-[10px] text-text-muted uppercase tracking-widest bg-card px-2 py-1 stardew-border rounded-sm">
            {post.date}
          </span>
          <h1 className="text-3xl md:text-4xl font-pixel text-primary leading-tight">
            {post.title}
          </h1>
          <DialogueBox name="Journal Summary">
            {post.description}
          </DialogueBox>
        </header>

        <div className="prose prose-invert max-w-none font-sans text-lg text-text-primary leading-relaxed space-y-6">
          <ReactMarkdown
            components={{
              h1: ({ ...props }) => <h1 className="text-2xl font-pixel text-primary pt-8" {...props} />,
              h2: ({ ...props }) => <h2 className="text-xl font-pixel text-primary pt-6" {...props} />,
              h3: ({ ...props }) => <h3 className="text-lg font-pixel text-secondary pt-4" {...props} />,
              p: ({ ...props }) => <p className="leading-loose" {...props} />,
              ul: ({ ...props }) => <ul className="list-disc list-inside space-y-2 ml-4" {...props} />,
              code: ({ ...props }) => <code className="bg-[#1A1A1A] p-1 rounded font-mono text-secondary" {...props} />,
              blockquote: ({ ...props }) => <blockquote className="border-l-4 border-primary pl-4 italic text-text-muted" {...props} />,
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>
      </article>

      <div className="mt-16 pt-8 border-t-[3px] border-border text-center">
        <p className="font-pixel text-xs text-text-muted">Thanks for visiting my digital farmstead. 🌾</p>
      </div>
    </div>
  );
}
