'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { finalPrice } from '@/lib/api';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);

  // localStorage solo existe en el navegador, por eso se lee dentro de useEffect
  useEffect(() => {
    try {
      setItems(JSON.parse(localStorage.getItem('stylehub-next-cart')) ?? []);
    } catch {
      setItems([]);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem('stylehub-next-cart', JSON.stringify(items));
  }, [items, ready]);

  const add = (product) =>
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (!found) return [...prev, { id: product.id, name: product.name, price: finalPrice(product), quantity: 1 }];
      if (found.quantity >= product.stock) return prev;
      return prev.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i));
    });

  const remove = (id) => setItems((prev) => prev.filter((i) => i.id !== id));
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

  return <CartContext.Provider value={{ items, count, total, add, remove }}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
