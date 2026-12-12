import { Link } from 'react-router-dom';

import { useCart } from '../context/CartContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { calculateFinalPrice, formatPrice, mediaUrl } from '../lib/utils.js';
import HeartIcon from './HeartIcon.jsx';

export default function ProductCard({ product }) {
  const cart = useCart();
  const favorites = useFavorites();
  const { showToast } = useToast();

  const isFavorite = favorites.isFavorite(product.id);
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  const imageUrl = mediaUrl(product.image);

  const handleAddToCart = () => {
    cart.add(product.id);
    showToast(`«${product.title}» добавлен в корзину`);
  };

  const handleToggleFavorite = () => {
    favorites.toggle(product.id);
  };

  return (
    <article className="product-card">
      <Link
        className="product-card__media"
        to={`/product/${product.id}`}
        tabIndex={-1}
        aria-label={product.title}
      >
        <img
          className="product-card__image"
          src={imageUrl}
          srcSet={`${imageUrl} 640w`}
          sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
          alt={product.alt || `${product.title} — фото товара`}
          width="640"
          height="480"
          loading="lazy"
        />
      </Link>

      <div className="product-card__body">
        <p className="product-card__brand">{product.brand}</p>
        <h3 className="product-card__title">
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>

        <ul className="product-card__specs">
          {product.specs.map((spec) => (
            <li key={spec}>{spec}</li>
          ))}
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
        className={
          isFavorite ? 'product-card__fav product-card__fav--active' : 'product-card__fav'
        }
        type="button"
        onClick={handleToggleFavorite}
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
          ) : product.badge === 'hit' ? (
            'Хит'
          ) : (
            'Новинка'
          )}
        </span>
      ) : null}
    </article>
  );
}
