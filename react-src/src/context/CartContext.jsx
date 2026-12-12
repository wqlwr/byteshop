import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';

import { products } from '../data/products.js';
import { calculateFinalPrice } from '../lib/utils.js';
import { useLocalStorage } from '../hooks/useLocalStorage.js';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage('byteshop-cart', []);

  const add = useCallback(
    (id) => {
      setItems((previous) => {
        const existing = previous.find((item) => item.id === id);

        if (existing) {
          return previous.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item));
        }

        return [...previous, { id, qty: 1 }];
      });
    },
    [setItems]
  );

  const remove = useCallback(
    (id) => setItems((previous) => previous.filter((item) => item.id !== id)),
    [setItems]
  );

  const setQty = useCallback(
    (id, qty) => {
      setItems((previous) => {
        if (qty <= 0) return previous.filter((item) => item.id !== id);

        return previous.map((item) => (item.id === id ? { ...item, qty } : item));
      });
    },
    [setItems]
  );

  const clear = useCallback(() => setItems([]), [setItems]);

  const count = useMemo(() => items.reduce((sum, item) => sum + item.qty, 0), [items]);

  const total = useMemo(
    () =>
      items.reduce((sum, item) => {
        const product = products.find((candidate) => candidate.id === item.id);

        if (!product) return sum;

        return sum + calculateFinalPrice(product.price, product.discountPercent) * item.qty;
      }, 0),
    [items]
  );

  // Статическая шапка слушает это событие и обновляет счётчик.
  useEffect(() => {
    window.dispatchEvent(new Event('byteshop:storage'));
  }, [items]);

  const value = useMemo(
    () => ({ items, add, remove, setQty, clear, count, total }),
    [items, add, remove, setQty, clear, count, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
