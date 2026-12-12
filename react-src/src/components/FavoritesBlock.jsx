import { useFavorites } from '../context/FavoritesContext.jsx';
import { products } from '../data/products.js';
import ProductCard from './ProductCard.jsx';

export default function FavoritesBlock() {
  const favorites = useFavorites();

  const favoriteProducts = favorites.ids
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  return (
    <>
      <div className="products-grid" id="favorites-grid">
        {favoriteProducts.map((product) => <ProductCard product={product} key={product.id} />)}
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="favorites-empty" id="favorites-empty">
          <p className="favorites-empty__text">В избранном пока пусто</p>
          <a className="button button--primary" href="catalog.html">Перейти в каталог</a>
        </div>
      ) : null}
    </>
  );
}
