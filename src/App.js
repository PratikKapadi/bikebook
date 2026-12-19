import "./App.css";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle";
import AppRouter from "./router/AppRouter";
import { createContext, useEffect, useReducer } from "react";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";

export const WishlistContext = createContext();

const WISHLIST_STORAGE_KEY = "bikebook_wishlist";

const loadInitialWishlist = () => {
  try {
    const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const WishlistReducer = (wishlist, action) => {
  switch (action.type) {
    case "ADDTOWISHLIST": {
      if (!action.item?.model) return wishlist;
      const alreadyExists = wishlist.some(
        (wishlistItem) => wishlistItem.model === action.item.model
      );
      return alreadyExists ? wishlist : [...wishlist, action.item];
    }
    case "REMOVETOWISHLIST":
      return wishlist.filter(
        (wishlistItem) => wishlistItem.model !== action.item?.model
      );
    case "CLEARWISHLIST":
      return [];
    default:
      return wishlist;
  }
};

function App() {
  const [wishlist, dispatchWishlist] = useReducer(
    WishlistReducer,
    [],
    loadInitialWishlist
  );

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota / private mode errors
    }
  }, [wishlist]);

  const addToWishlist = (product) =>
    dispatchWishlist({ type: "ADDTOWISHLIST", item: product });
  const removeFromWishlist = (product) =>
    dispatchWishlist({ type: "REMOVETOWISHLIST", item: product });
  const clearWishlist = () => dispatchWishlist({ type: "CLEARWISHLIST" });

  return (
    <div>
      <WishlistContext.Provider
        value={{ wishlist, addToWishlist, removeFromWishlist, clearWishlist }}
      >
        <AppRouter />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick
          pauseOnHover
          theme="dark"
          toastClassName="bikebook-toast"
        />
      </WishlistContext.Provider>
    </div>
  );
}

export default App;
