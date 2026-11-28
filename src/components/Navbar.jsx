import { Link, NavLink } from "react-router-dom";
import { useStore } from "../context/useStore";

function Navbar() {
  const { cartCount, wishlist } = useStore();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-tight text-indigo-600"
        >
          ShopEase<span className="text-gray-900">.</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `transition hover:text-indigo-600 ${
                isActive ? "font-semibold text-indigo-600" : "text-gray-700"
              }`
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/wishlist"
            className={({ isActive }) =>
              `transition hover:text-indigo-600 ${
                isActive ? "font-semibold text-indigo-600" : "text-gray-700"
              }`
            }
          >
            Wishlist
            {wishlist.length > 0 && (
              <span className="ml-1 rounded-full bg-pink-100 px-2 py-0.5 text-xs text-pink-600">
                {wishlist.length}
              </span>
            )}
          </NavLink>
        </div>

        {/* Search */}
        <div className="hidden w-1/3 md:block">
          <input
            type="text"
            placeholder="Search products..."
            className="w-full rounded-full border border-gray-300 px-4 py-2 text-sm outline-none focus:border-indigo-500"
          />
        </div>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
        >
          <span>Cart</span>

          <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1.5 text-xs font-bold text-indigo-600">
            {cartCount}
          </span>
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
