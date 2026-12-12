import { useCart } from '../context/CartContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { calculateFinalPrice, formatPrice } from '../lib/utils.js';

function HeartIcon({ filled }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M19.5 12.57 12 20l-7.5-7.43a5 5 0 1 1 7.5-6.57 5 5 0 1 1 7.5 6.57Z" />
    </svg>
  );
}

export default function ProductCard({ product }) {
  const cart = useCart();
  const favorites = useFavorites();

  const isFavorite = favorites.isFavorite(product.id);
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);

  const handleAddToCart = () => {
    cart.add(product.id);
    window.showToast?.(`«${product.title}» добавлен в корзину`);
  };

  return (
    <article className="product-card">
      <a className="product-card__media" href={`product.html?id=${product.id}`} tabIndex={-1} aria-label={product.title}>
        <img
          className="product-card__image"
          src={product.image}
          srcSet={`${product.image} 640w`}
          sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
          alt={product.alt || `${product.title} — фото товара`}
          width="640"
          height="480"
          loading="lazy"
        />
      </a>

      <div className="product-card__body">
        <p className="product-card__brand">{product.brand}</p>
        <h3 className="product-card__title">
          <a href={`product.html?id=${product.id}`}>{product.title}</a>
        </h3>

        <ul className="product-card__specs">
          {product.specs.map((spec) => <li key={spec}>{spec}</li>)}
        </ul>

        <div className="product-card__footer">
          <div className="product-card__price">
            <span className="product-card__current">
              <span className="visually-hidden">Цена: </span>
              {formatPrice(finalPrice)}
            </span>
            {product.oldPrice ? (
              <span className="product-card__old">
                <span className="visually-hidden">Старая цена: </span>
                {formatPrice(product.oldPrice)}
              </span>
            ) : null}
          </div>

          <button
            className="product-card__cart"
            type="button"
            onClick={handleAddToCart}
            aria-label={`Добавить ${product.title} в корзину`}
          >
            +
          </button>
        </div>
      </div>

      <button
        className={isFavorite ? 'product-card__fav product-card__fav--active' : 'product-card__fav'}
        type="button"
        onClick={() => favorites.toggle(product.id)}
        aria-pressed={isFavorite}
        aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
      >
        <HeartIcon filled={isFavorite} />
      </button>

      {product.badge ? (
        <span className={`product-card__badge product-card__badge--${product.badge}`}>
          {product.badge === 'discount' ? (
            <>
              <span className="visually-hidden">Скидка </span>
              {`-${product.discountPercent}%`}
            </>
          ) : product.badge === 'hit' ? 'Хит' : 'Новинка'}
        </span>
      ) : null}
    </article>
  );
}
