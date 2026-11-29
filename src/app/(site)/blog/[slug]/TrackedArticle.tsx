"use client";

import { useSectionTracker } from '@/app/(marketing)/components/useSectionTracker';
import VisitTracker from '@/app/(marketing)/components/VisitTracker';
import { ReactNode } from 'react';

interface TrackedArticleProps {
  slug: string;
  title: string;
  children: ReactNode;
}

export default function TrackedArticle({ slug, title, children }: TrackedArticleProps) {
  const { ref: articleRef } = useSectionTracker({
    sectionId: `blog-post-${slug}`,
    sectionName: `Blog Post: ${title}`,
    minReadTime: 5000,
  });

  return (
    <article 
      ref={articleRef}
      className="relative mx-auto max-w-3xl px-4 py-20 md:px-6 md:py-28"
    >
      <VisitTracker pageName={`blog-post-${slug}`} />
      {children}
    </article>
  );
}