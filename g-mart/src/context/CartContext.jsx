import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'gmart-cart-v1';

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); } catch { return []; }
  });
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(items)); }, [items]);

  const addItem = (product, weight, packs) => setItems((current) => {
    const key = `${product.id}-${weight}`;
    const found = current.find((item) => item.key === key);
    if (found) return current.map((item) => item.key === key ? { ...item, packs: item.packs + packs } : item);
    return [...current, { key, product, weight, packs }];
  });
  const changePacks = (key, delta) => setItems((current) => current
    .map((item) => item.key === key ? { ...item, packs: item.packs + delta } : item)
    .filter((item) => item.packs > 0));
  const removeItem = (key) => setItems((current) => current.filter((item) => item.key !== key));
  const clearCart = () => setItems([]);
  const subtotal = items.reduce((sum, item) => sum + (item.product.price * item.weight * item.packs), 0);
  const count = items.reduce((sum, item) => sum + item.packs, 0);
  const value = useMemo(() => ({ items, addItem, changePacks, removeItem, clearCart, subtotal, count }), [items, subtotal, count]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
