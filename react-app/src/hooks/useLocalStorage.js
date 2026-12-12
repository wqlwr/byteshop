import { useEffect, useState } from 'react';

// Хранит состояние в localStorage под ключом сайта.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? initialValue : JSON.parse(raw);
    } catch (error) {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      // Хранилище может быть недоступно — не ломаем интерфейс.
    }
  }, [key, value]);

  return [value, setValue];
}
