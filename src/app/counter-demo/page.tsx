import Counter from '../components/Counter';

export default function CounterDemoPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Counter Demo</h1>
      <p className="mb-4">This is a Server Component rendering a Client Component:</p>
      <Counter />
    </div>
  );
}

