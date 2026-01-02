interface UserPageProps {
  params: Promise<{
    username: string;
  }>;
}

export default async function UserPage({ params }: UserPageProps) {
  const { username } = await params;
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">
        Welcome, {username}
      </h1>
    </div>
  );
}

