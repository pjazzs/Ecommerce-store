import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-lg">
      {/* Product Image */}
      <Link to={`/product/${product.id}`}>
        <div className="flex h-56 items-center justify-center bg-gray-50 p-6">
          <img
            src={product.image}
            alt={product.title}
            className="h-full w-full object-contain"
          />
        </div>
      </Link>

      {/* Product Information */}
      <div className="p-4">
        <p className="mb-2 text-xs uppercase tracking-wide text-indigo-600">
          {product.category}
        </p>

        <h3 className="mb-2 line-clamp-2 font-semibold text-gray-900">
          {product.title}
        </h3>

        <div className="flex items-center justify-between">
          <p className="text-lg font-bold text-gray-900">
            ${product.price.toFixed(2)}
          </p>

          <span className="text-sm text-yellow-500">
            ★ {product.rating?.rate || "N/A"}
          </span>
        </div>

        <Link
          to={`/product/${product.id}`}
          className="mt-4 block rounded-lg bg-indigo-600 py-2 text-center text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
