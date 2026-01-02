import type { Metadata } from 'next';

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Mock function to fetch blog post
async function getPostBySlug(slug: string) {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 100));
  
  // Mock blog posts
  const posts: Record<string, { title: string; description: string }> = {
    'getting-started': {
      title: 'Getting Started with Next.js',
      description: 'Learn how to build modern web applications with Next.js',
    },
    'advanced-routing': {
      title: 'Advanced Routing Patterns',
      description: 'Explore dynamic and catch-all routes in Next.js',
    },
  };

  return posts[slug] || { title: slug, description: 'Blog post content' };
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article',
      images: [
        {
          url: `https://og-image.vercel.app/${encodeURIComponent(post.title)}.png`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [`https://og-image.vercel.app/${encodeURIComponent(post.title)}.png`],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
      <p className="text-gray-600">{post.description}</p>
    </div>
  );
}

