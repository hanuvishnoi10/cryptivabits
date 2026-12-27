import React, { createContext, useContext, useEffect, useRef, useState } from 'react';

export interface CartItem {
  id: string;
  name: string;
  variant: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  addItem: (item: CartItem) => void;
  updateQty: (id: string, variant: string, qty: number) => void;
  removeItem: (id: string, variant: string) => void;
  clearCart: () => void;
  lastAdded: CartItem | null;
  dismissToast: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem('cb_cart');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [lastAdded, setLastAdded] = useState<CartItem | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const dismissToast = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    setLastAdded(null);
  };

  const persist = (next: CartItem[]) => {
    setItems(next);
    try {
      localStorage.setItem('cb_cart', JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const addItem = (incoming: CartItem) => {
    const idx = items.findIndex((i) => i.id === incoming.id && i.variant === incoming.variant);
    if (idx > -1) {
      const updated = [...items];
      updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + incoming.quantity };
      persist(updated);
    } else {
      persist([...items, incoming]);
    }
    setLastAdded(incoming);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setLastAdded(null);
      timerRef.current = null;
    }, 5000);
  };

  const updateQty = (id: string, variant: string, qty: number) => {
    if (qty <= 0) {
      removeItem(id, variant);
      return;
    }
    persist(items.map((i) => (i.id === id && i.variant === variant ? { ...i, quantity: qty } : i)));
  };

  const removeItem = (id: string, variant: string) => {
    persist(items.filter((i) => !(i.id === id && i.variant === variant)));
  };

  const clearCart = () => persist([]);

  const totalCount = items.reduce((acc, i) => acc + i.quantity, 0);
  const subtotal = items.reduce((acc, i) => acc + i.price * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ items, totalCount, subtotal, addItem, updateQty, removeItem, clearCart, lastAdded, dismissToast }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
