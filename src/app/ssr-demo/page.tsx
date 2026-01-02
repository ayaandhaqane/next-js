export default function SSRDemoPage() {
  const currentTime = new Date().toLocaleTimeString();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">SSR Simulation</h1>
      <p className="text-lg">
        Current time: <strong>{currentTime}</strong>
      </p>
      <p className="mt-4 text-sm text-gray-500">
        Refresh the page to see if the time updates (it should, since this is server-rendered).
      </p>
    </div>
  );
}

