import { Link } from "react-router-dom";
import { useStore } from "../context/useStore";

function Cart() {
  const {
    cart,
    cartCount,
    cartTotal,
    removeFromCart,
    updateQuantity,
    clearCart,
  } = useStore();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl mb-4">🛒</div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Your cart is empty
        </h1>

        <p className="text-gray-500 mb-6">
          You haven't added any products to your cart yet.
        </p>

        <Link
          to="/"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Shopping Cart</h1>

          <p className="text-gray-500 mt-1">{cartCount} item(s) in your cart</p>
        </div>

        <button
          onClick={clearCart}
          className="text-red-600 hover:text-red-800 font-medium"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row gap-5"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full sm:w-28 h-40 sm:h-28 object-contain"
              />

              <div className="flex-1">
                <h2 className="font-semibold text-gray-800">{item.title}</h2>

                <p className="text-blue-600 font-bold mt-2">
                  ${item.price.toFixed(2)}
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-4">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-1 hover:bg-gray-100"
                    >
                      −
                    </button>

                    <span className="px-3 py-1">{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>

              <div className="font-bold text-gray-800 sm:text-right">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 h-fit">
          <h2 className="text-xl font-bold text-gray-800 mb-6">
            Order Summary
          </h2>

          <div className="flex justify-between text-gray-600 mb-3">
            <span>Items</span>
            <span>{cartCount}</span>
          </div>

          <div className="flex justify-between text-gray-600 mb-4">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <div className="border-t pt-4 flex justify-between font-bold text-lg">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>

          <Link
            to="/checkout"
            className="block text-center bg-blue-600 text-white py-3 rounded-lg mt-6 hover:bg-blue-700 transition"
          >
            Proceed to Checkout
          </Link>

          <Link
            to="/"
            className="block text-center text-blue-600 mt-4 hover:underline"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cart;
