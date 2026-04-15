import { create } from 'zustand';

export interface CartItem {
  id: number;
  productId: number;
  quantity: number;
  product?: {
    id: number;
    name: string;
    price: number;
  };
}

interface CartState {
  items: CartItem[];
  setItems: (items: CartItem[]) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  setItems: (items) => set({ items }),
  clear: () => set({ items: [] }),
}));
