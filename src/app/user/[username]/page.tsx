import type { Metadata } from 'next';

interface UserPageProps {
  params: Promise<{
    username: string;
  }>;
}

// Mock function to fetch user data
async function getUserData(username: string) {
  // Simulate API call
  await new Promise((resolve) => setTimeout(resolve, 100));
  
  // Mock user data - in real app, fetch from API
  const users: Record<string, { name: string; bio: string }> = {
    john: { name: 'John Doe', bio: 'Software developer and tech enthusiast' },
    jane: { name: 'Jane Smith', bio: 'Designer and creative professional' },
  };

  return users[username] || { name: username, bio: 'User profile' };
}

export async function generateMetadata({ params }: UserPageProps): Promise<Metadata> {
  const { username } = await params;
  const user = await getUserData(username);

  return {
    title: `${user.name} - User Profile`,
    description: user.bio,
    openGraph: {
      title: `${user.name} - User Profile`,
      description: user.bio,
      type: 'profile',
    },
    twitter: {
      card: 'summary',
      title: `${user.name} - User Profile`,
      description: user.bio,
    },
  };
}

export default async function UserPage({ params }: UserPageProps) {
  const { username } = await params;
  const user = await getUserData(username);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-2">{user.name}</h1>
      <p className="text-gray-600">{user.bio}</p>
    </div>
  );
}

