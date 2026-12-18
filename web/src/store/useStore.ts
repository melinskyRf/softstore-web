import { create } from 'zustand';
import { CartItem, Theme, Product } from '../types';

interface StoreState {
  cart: CartItem[];
  theme: Theme;
  isDarkMode: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  toggleTheme: () => void;
  toggleDarkMode: () => void;
}

export const useStore = create<StoreState>((set) => ({
  cart: [],
  theme: 'purple',
  isDarkMode: true,
  addToCart: (product) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.product.id === product.id);
      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return { cart: [...state.cart, { product, quantity: 1 }] };
    }),
  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.product.id !== productId),
    })),
  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    })),
  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'purple' ? 'red' : 'purple',
    })),
  toggleDarkMode: () =>
    set((state) => ({
      isDarkMode: !state.isDarkMode,
    })),
}));