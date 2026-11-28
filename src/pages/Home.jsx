import { useEffect, useState } from "react";

import { getProducts } from "../services/productService";
import ProductGrid from "../components/ProductGrid";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-6 py-12">
      {/* Hero Section */}
      <section className="mb-12 rounded-3xl bg-indigo-600 px-8 py-16 text-white md:px-16">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-indigo-200">
            Welcome to ShopEase
          </p>

          <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl">
            Find Everything You Need, All in One Place.
          </h1>

          <p className="mb-8 text-indigo-100">
            Discover quality products at amazing prices. Your next favourite
            purchase is just a click away.
          </p>

          <a
            href="#products"
            className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-indigo-600 transition hover:bg-gray-100"
          >
            Explore Products
          </a>
        </div>
      </section>

      {/* Products Section */}
      <section id="products">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Featured Products
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Explore our latest collection.
          </p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-16 text-center">
            <p className="text-lg text-gray-500">Loading products...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-600">
            {error}
            <button
              onClick={() => window.location.reload()}
              className="ml-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Products */}
        {!loading && !error && products.length > 0 && (
          <ProductGrid products={products} />
        )}
      </section>
    </main>
  );
}

export default Home;
