import { Link } from "react-router-dom";
import { useStore } from "../context/useStore";

function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useStore();

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl mb-4">♡</div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Your Wishlist is Empty
        </h1>

        <p className="text-gray-500 mb-6">
          Save products you love and come back to them later.
        </p>

        <Link
          to="/"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Wishlist</h1>

        <p className="text-gray-500 mt-2">
          You have {wishlist.length} saved product(s).
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {wishlist.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition"
          >
            <Link to={`/product/${product.id}`}>
              <div className="h-48 flex items-center justify-center mb-4">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <h2 className="font-semibold text-gray-800 line-clamp-2 min-h-12">
                {product.title}
              </h2>
            </Link>

            <p className="text-indigo-600 font-bold text-lg mt-3">
              ${product.price.toFixed(2)}
            </p>

            <div className="flex flex-col gap-3 mt-5">
              <button
                onClick={() => handleAddToCart(product)}
                className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
              >
                Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                className="w-full border border-red-300 text-red-600 py-2 rounded-lg hover:bg-red-50 transition"
              >
                Remove from Wishlist
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Wishlist;
