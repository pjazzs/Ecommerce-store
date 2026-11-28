import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import { useStore } from "../context/useStore";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart, toggleWishlist, wishlist } = useStore();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch {
        setError("Unable to load product details.");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  const isWishlisted = wishlist.some((item) => item.id === product?.id);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading product...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <p className="text-red-600 mb-4">{error || "Product not found."}</p>

        <Link to="/" className="text-blue-600 hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <Link to="/" className="text-blue-600 hover:underline mb-8 inline-block">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="bg-white rounded-xl p-8 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

        <div>
          <p className="text-sm uppercase text-blue-600 font-semibold mb-3">
            {product.category}
          </p>

          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 leading-7 mb-5">{product.description}</p>

          <p className="text-3xl font-bold text-blue-600 mb-4">
            ${product.price.toFixed(2)}
          </p>

          <p className="text-yellow-500 mb-8">
            ★ {product.rating?.rate} / 5
            <span className="text-gray-500 ml-2">
              ({product.rating?.count} reviews)
            </span>
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleAddToCart}
              className={`px-6 py-3 rounded-lg font-semibold text-white transition ${
                added ? "bg-green-600" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {added ? "✓ Added to Cart" : "Add to Cart"}
            </button>

            <button
              onClick={() => toggleWishlist(product)}
              className="border border-gray-300 px-6 py-3 rounded-lg hover:bg-gray-100 transition"
            >
              {isWishlisted ? "♥ Remove from Wishlist" : "♡ Add to Wishlist"}
            </button>
          </div>

          {added && (
            <div className="mt-5 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
              ✓ Product added to your cart successfully!
              <Link to="/cart" className="ml-2 font-semibold underline">
                View Cart
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
