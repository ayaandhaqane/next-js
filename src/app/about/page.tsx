import type { Metadata } from 'next';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'About Us - My Dashboard App',
  description: 'Learn more about our company and mission',
};

export default function AboutPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">About Us</h1>
      <p>This is a static page with force-static export.</p>
    </div>
  );
}

