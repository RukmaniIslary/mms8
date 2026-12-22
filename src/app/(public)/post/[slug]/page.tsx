import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { prisma } from '@/lib/db/prisma';
import PostPageClient from './PostPageClient';
import Script from 'next/script';

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://mmsvault.site';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.post.findUnique({
    where: { slug, status: 'PUBLISHED' },
    select: { title: true, description: true, thumbnailUrl: true, slug: true, publishedAt: true, updatedAt: true, category: { select: { name: true } } },
  });

  if (!post) return { title: 'Post Not Found' };

  const url = `${BASE_URL}/post/${post.slug}`;
  const description = post.description || `Watch ${post.title} on MMSVault – trending adult media directory.`;

  return {
    title: post.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'video.other',
      siteName: 'MMSVault',
      url,
      title: post.title,
      description,
      images: [{ url: post.thumbnailUrl, width: 1280, height: 720, alt: post.title }],
      ...(post.publishedAt ? { publishedTime: post.publishedAt.toISOString() } : {}),
      ...(post.updatedAt ? { modifiedTime: post.updatedAt.toISOString() } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      images: [post.thumbnailUrl],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  const post = await prisma.post.findUnique({
    where: { slug, status: 'PUBLISHED' },
    include: {
      category: true,
      tags: { include: { tag: true } },
    },
  });

  if (!post) notFound();

  // Try same category first, fall back to site-wide if not enough
  let related = await prisma.post.findMany({
    where: { status: 'PUBLISHED', categoryId: post.categoryId, NOT: { id: post.id } },
    orderBy: { views: 'desc' },
    take: 8,
    include: { category: { select: { name: true, slug: true } } },
  });

  if (related.length < 4) {
    related = await prisma.post.findMany({
      where: { status: 'PUBLISHED', NOT: { id: post.id } },
      orderBy: { views: 'desc' },
      take: 8,
      include: { category: { select: { name: true, slug: true } } },
    });
  }

  const postUrl = `${BASE_URL}/post/${post.slug}`;
  const description = post.description || `Watch ${post.title} on MMSVault.`;

  // JSON-LD structured data for Google rich results
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: post.title,
    description,
    thumbnailUrl: post.thumbnailUrl,
    uploadDate: (post.publishedAt || post.createdAt).toISOString(),
    contentUrl: postUrl,
    embedUrl: postUrl,
    publisher: {
      '@type': 'Organization',
      name: 'MMSVault',
      url: BASE_URL,
    },
  };

  return (
    <>
      <Script
        id="json-ld-post"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PostPageClient post={JSON.parse(JSON.stringify(post))} related={JSON.parse(JSON.stringify(related))} />
    </>
  );
}
