import { createContext } from "react";

type CartItems = { id: string; quantity: number }[];

export const CartContext = createContext<{
  cart: CartItems;
  addToCart: (id: string, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  editQuantity: (id: string, quantity: number) => void;
  getQuantity: (id: string) => number;
  emptyCart: () => void;
} | null>(null);
