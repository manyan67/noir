import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { StateCreator } from 'zustand';

// --- Product type ---
export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'sunglasses' | 'optical' | 'men' | 'women' | 'unisex';
  price: number;
  material: string;
  color: string;
  lensType: string;
  availability: boolean;
  image: string;
}

// --- Cart slice ---
export interface CartItem extends Product {
  quantity: number;
}

export interface CartSlice {
  items: CartItem[];
  addItem: (product: Product & { quantity?: number }) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartCount: () => number;
}

// --- Wishlist slice ---
export interface WishlistSlice {
  items: string[];
  addItem: (productId: string) => void;
  removeItem: (productId: string) => void;
  toggleItem: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  getWishlistCount: () => number;
}

// --- User slice ---
export interface UserSlice {
  isAuthenticated: boolean;
  name: string;
  email: string;
  login: (name: string, email: string) => void;
  logout: () => void;
  updateProfile: (name: string, email: string) => void;
}

// --- Combined store type ---
export interface StoreState {
  cart: CartSlice;
  wishlist: WishlistSlice;
  user: UserSlice;
}

const saveToLocalStorage = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error('Failed to save to localStorage:', e);
  }
};

const createStore: StateCreator<StoreState> = (set, get) => ({
  cart: {
    items: [],
    addItem: (product) => {
      set((state) => {
        const existingItem = state.cart.items.find((item) => item.id === product.id);
        const qty = product.quantity ?? 1;
        let updatedItems;
        if (existingItem) {
          updatedItems = state.cart.items.map((item) =>
            item.id === product.id ? { ...item, quantity: (item.quantity || 1) + qty } : item
          );
        } else {
          updatedItems = [...state.cart.items, { ...product, quantity: qty }];
        }
        saveToLocalStorage('cart', updatedItems);
        return { cart: { ...state.cart, items: updatedItems } };
      });
    },
    removeItem: (productId) => {
      set((state) => {
        const updatedItems = state.cart.items.filter((item) => item.id !== productId);
        saveToLocalStorage('cart', updatedItems);
        return { cart: { ...state.cart, items: updatedItems } };
      });
    },
    updateQuantity: (productId, quantity) => {
      set((state) => {
        if (quantity <= 0) {
          get().cart.removeItem(productId);
          return state;
        }
        const updatedItems = state.cart.items.map((item) =>
          item.id === productId ? { ...item, quantity } : item
        );
        saveToLocalStorage('cart', updatedItems);
        return { cart: { ...state.cart, items: updatedItems } };
      });
    },
    clearCart: () => {
      set((state) => ({ cart: { ...state.cart, items: [] } }));
      saveToLocalStorage('cart', []);
    },
    getCartCount: () => {
      const items = get().cart.items;
      return items.reduce((sum, item) => sum + (item.quantity || 0), 0);
    },
  },
  wishlist: {
    items: [],
    addItem: (productId) => {
      set((state) => {
        const updatedWishlist = state.wishlist.items.includes(productId)
          ? state.wishlist.items
          : [...state.wishlist.items, productId];
        saveToLocalStorage('wishlist', updatedWishlist);
        return { wishlist: { ...state.wishlist, items: updatedWishlist } };
      });
    },
    removeItem: (productId) => {
      set((state) => {
        const updatedWishlist = state.wishlist.items.filter((id) => id !== productId);
        saveToLocalStorage('wishlist', updatedWishlist);
        return { wishlist: { ...state.wishlist, items: updatedWishlist } };
      });
    },
    toggleItem: (productId) => {
      set((state) => {
        const isIncluded = state.wishlist.items.includes(productId);
        const updatedWishlist = isIncluded
          ? state.wishlist.items.filter((id) => id !== productId)
          : [...state.wishlist.items, productId];
        saveToLocalStorage('wishlist', updatedWishlist);
        return { wishlist: { ...state.wishlist, items: updatedWishlist } };
      });
    },
    isInWishlist: (productId) => {
      return get().wishlist.items.includes(productId);
    },
    getWishlistCount: () => {
      return get().wishlist.items.length;
    },
  },
  user: {
    isAuthenticated: false,
    name: '',
    email: '',
    login: (name, email) => {
      set({ user: { isAuthenticated: true, name, email, login: get().user.login, logout: get().user.logout, updateProfile: get().user.updateProfile } });
    },
    logout: () => {
      set({ user: { isAuthenticated: false, name: '', email: '', login: get().user.login, logout: get().user.logout, updateProfile: get().user.updateProfile } });
    },
    updateProfile: (name, email) => {
      set({ user: { ...get().user, name, email } });
    },
  },
});

export const useStore = create<StoreState>()(
  persist(createStore, {
    name: 'noir-store',
    partialize: (state) => ({
      cart: state.cart,
      wishlist: state.wishlist,
      user: state.user,
    }),
  })
);