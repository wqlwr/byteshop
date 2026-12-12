import { createContext, useCallback, useContext, useEffect, useMemo } from 'react';

import { useLocalStorage } from '../hooks/useLocalStorage.js';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const [ids, setIds] = useLocalStorage('byteshop-favorites', []);

  const toggle = useCallback(
    (id) => {
      setIds((previous) =>
        previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]
      );
    },
    [setIds]
  );

  const isFavorite = useCallback((id) => ids.includes(id), [ids]);

  useEffect(() => {
    window.dispatchEvent(new Event('byteshop:storage'));
  }, [ids]);

  const value = useMemo(() => ({ ids, toggle, isFavorite, count: ids.length }), [ids, toggle, isFavorite]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
