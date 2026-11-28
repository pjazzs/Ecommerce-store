import { useReducer } from "react";
import { StoreContext } from "./StoreContextValue";

const initialState = {
  cart: [],
  wishlist: [],
};

function storeReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingProduct = state.cart.find(
        (item) => item.id === action.payload.id,
      );

      if (existingProduct) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        };
      }

      return {
        ...state,
        cart: [...state.cart, { ...action.payload, quantity: 1 }],
      };
    }

    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };

    case "UPDATE_QUANTITY":
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload.id
            ? {
                ...item,
                quantity: Math.max(1, action.payload.quantity),
              }
            : item,
        ),
      };

    case "TOGGLE_WISHLIST": {
      const alreadySaved = state.wishlist.some(
        (item) => item.id === action.payload.id,
      );

      return {
        ...state,
        wishlist: alreadySaved
          ? state.wishlist.filter((item) => item.id !== action.payload.id)
          : [...state.wishlist, action.payload],
      };
    }

    case "CLEAR_CART":
      return {
        ...state,
        cart: [],
      };

    default:
      return state;
  }
}

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, initialState);

  const addToCart = (product) => {
    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });
  };

  const removeFromCart = (productId) => {
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: productId,
    });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({
      type: "UPDATE_QUANTITY",
      payload: {
        id: productId,
        quantity,
      },
    });
  };

  const toggleWishlist = (product) => {
    dispatch({
      type: "TOGGLE_WISHLIST",
      payload: product,
    });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const cartCount = state.cart.length;
  const totalQuantity = state.cart.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  const cartTotal = state.cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const value = {
    cart: state.cart,
    wishlist: state.wishlist,
    cartCount,
    totalQuantity,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    toggleWishlist,
    clearCart,
  };

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}
