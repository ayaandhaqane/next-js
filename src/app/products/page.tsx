interface Product {
  id: number;
  title: string;
}

interface ProductsResponse {
  products: Product[];
}

export default async function ProductsPage() {
  const response = await fetch('https://dummyjson.com/products', {
    cache: 'no-store', // Ensure fresh data on each request
  });
  const data: ProductsResponse = await response.json();
  const products = data.products.slice(0, 5);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <ul className="list-disc list-inside space-y-2">
        {products.map((product) => (
          <li key={product.id}>{product.title}</li>
        ))}
      </ul>
    </div>
  );
}

