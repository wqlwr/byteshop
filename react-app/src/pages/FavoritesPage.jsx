import { useEffect } from 'react';
import { Link } from 'react-router-dom';

import ProductCard from '../components/ProductCard.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { products } from '../data/products.js';

export default function FavoritesPage() {
  const favorites = useFavorites();

  useEffect(() => {
    document.title = 'Избранное — ByteShop';
  }, []);

  const favoriteProducts = favorites.ids
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  const isEmpty = favoriteProducts.length === 0;

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">Избранное</span>
      </nav>

      <section className="page-head">
        <h1>Избранное</h1>
        <p>Товары, которые вы отметили сердечком.</p>
      </section>

      <section className="section" aria-labelledby="favorites-title">
        <h2 className="visually-hidden" id="favorites-title">Избранные товары</h2>

        <div className="products-grid" id="favorites-grid">
          {favoriteProducts.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>

        {isEmpty ? (
          <div className="favorites-empty" id="favorites-empty">
            <p className="favorites-empty__text">В избранном пока пусто</p>
            <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
          </div>
        ) : null}
      </section>
    </>
  );
}
