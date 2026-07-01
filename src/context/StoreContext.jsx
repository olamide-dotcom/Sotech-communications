import { createContext, useContext, useMemo, useReducer } from "react";
import toast from "react-hot-toast";

const StoreContext = createContext(null);

const initialState = {
  cart: [],
  wishlist: [],
  recent: [],
  darkMode: false,
  recentSearches: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existing = state.cart.find((item) => item.id === action.product.id);
      const cart = existing
        ? state.cart.map((item) => (item.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item))
        : [...state.cart, { ...action.product, quantity: 1 }];
      return { ...state, cart };
    }
    case "BUY_NOW":
      return { ...state, cart: [{ ...action.product, quantity: 1 }] };
    case "UPDATE_QTY":
      return {
        ...state,
        cart: state.cart.map((item) => (item.id === action.id ? { ...item, quantity: Math.max(1, action.quantity) } : item)),
      };
    case "REMOVE_FROM_CART":
      return { ...state, cart: state.cart.filter((item) => item.id !== action.id) };
    case "TOGGLE_WISHLIST":
      return {
        ...state,
        wishlist: state.wishlist.includes(action.id)
          ? state.wishlist.filter((id) => id !== action.id)
          : [...state.wishlist, action.id],
      };
    case "ADD_RECENT":
      return { ...state, recent: [action.product, ...state.recent.filter((item) => item.id !== action.product.id)].slice(0, 6) };
    case "TOGGLE_DARK":
      return { ...state, darkMode: !state.darkMode };
    case "ADD_SEARCH":
      return { ...state, recentSearches: [action.query, ...state.recentSearches.filter((query) => query !== action.query)].slice(0, 5) };
    default:
      return state;
  }
};

export const StoreProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const value = useMemo(() => {
    const subtotal = state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
    const cartCount = state.cart.reduce((total, item) => total + item.quantity, 0);

    return {
      ...state,
      subtotal,
      cartCount,
      addToCart: (product) => {
        dispatch({ type: "ADD_TO_CART", product });
        toast.success(`${product.name} added to cart`);
      },
      buyNow: (product) => dispatch({ type: "BUY_NOW", product }),
      updateQuantity: (id, quantity) => dispatch({ type: "UPDATE_QTY", id, quantity }),
      removeFromCart: (id) => dispatch({ type: "REMOVE_FROM_CART", id }),
      toggleWishlist: (id) => dispatch({ type: "TOGGLE_WISHLIST", id }),
      addRecent: (product) => dispatch({ type: "ADD_RECENT", product }),
      toggleDarkMode: () => dispatch({ type: "TOGGLE_DARK" }),
      addSearch: (query) => dispatch({ type: "ADD_SEARCH", query }),
    };
  }, [state]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = () => useContext(StoreContext);
