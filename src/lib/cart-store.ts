import { create } from "zustand";
import type { Product, Size } from "./products";

export interface CartItem {
  product: Product;
  size: Size;
  qty: number;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (product: Product, size: Size) => void;
  remove: (id: string, size: Size) => void;
  updateQty: (id: string, size: Size, qty: number) => void;
  subtotal: () => number;
  count: () => number;
}

export const useCart = create<CartState>((set, get) => ({
  items: [],
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false }),
  toggle: () => set((s) => ({ isOpen: !s.isOpen })),
  add: (product, size) =>
    set((s) => {
      const existing = s.items.find((i) => i.product.id === product.id && i.size === size);
      if (existing) {
        return {
          isOpen: true,
          items: s.items.map((i) =>
            i === existing ? { ...i, qty: i.qty + 1 } : i,
          ),
        };
      }
      return { isOpen: true, items: [...s.items, { product, size, qty: 1 }] };
    }),
  remove: (id, size) =>
    set((s) => ({ items: s.items.filter((i) => !(i.product.id === id && i.size === size)) })),
  updateQty: (id, size, qty) =>
    set((s) => ({
      items: s.items.map((i) =>
        i.product.id === id && i.size === size ? { ...i, qty: Math.max(1, qty) } : i,
      ),
    })),
  subtotal: () => get().items.reduce((sum, i) => sum + i.product.price * i.qty, 0),
  count: () => get().items.reduce((n, i) => n + i.qty, 0),
}));
