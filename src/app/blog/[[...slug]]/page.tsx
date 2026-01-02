interface BlogPageProps {
  params: Promise<{
    slug?: string[];
  }>;
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const slugPath = slug ? `/${slug.join('/')}` : '';
  
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Blog</h1>
      <p>You visited: {slugPath || '/'}</p>
    </div>
  );
}

