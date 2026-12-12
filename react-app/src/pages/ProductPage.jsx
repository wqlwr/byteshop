import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

import HeartIcon from '../components/HeartIcon.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { categories, products } from '../data/products.js';
import {
  calculateFinalPrice,
  formatPrice,
  getProductStatus,
  getReviewsWord,
  getStarsText,
  mediaUrl,
} from '../lib/utils.js';

const similarProductIds = [5, 1, 9];
const benefits = ['Гарантия 3 года', 'Отправка за 12 часов', 'Официальный поставщик'];

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  const cart = useCart();
  const favorites = useFavorites();
  const { showToast } = useToast();

  useEffect(() => {
    document.title = product ? `${product.title} — ByteShop` : 'Товар не найден — ByteShop';
  }, [product]);

  if (!product) {
    return (
      <section className="page-head">
        <h1>Товар не найден</h1>
        <p>
          Вернитесь в <Link to="/catalog">каталог</Link> и выберите другой товар.
        </p>
      </section>
    );
  }

  const isFavorite = favorites.isFavorite(product.id);
  const finalPrice = calculateFinalPrice(product.price, product.discountPercent);
  const isInStock = product.isAvailable === true;
  const similarProducts = similarProductIds
    .map((similarId) => products.find((item) => item.id === similarId))
    .filter(Boolean);

  const handleAddToCart = () => {
    if (!isInStock) return;

    cart.add(product.id);
    showToast(`«${product.title}» добавлен в корзину`);
  };

  const rows = [
    ['Категория', categories[product.category]],
    ...(product.details || []),
    ['Гарантия', '36 месяцев'],
    ['Наличие', getProductStatus(product)],
  ];

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <Link to="/catalog">Каталог</Link>
        <span className="breadcrumbs__current">{product.title}</span>
      </nav>

      <article className="product-page">
        <div className="product-page__media">
          {product.badge ? (
            <span className="product-page__badge">{product.badge === 'hit' ? 'Хит' : product.badge === 'new' ? 'Новинка' : `-${product.discountPercent}%`}</span>
          ) : null}
          <img
            className="product-page__image"
            src={mediaUrl(product.image)}
            srcSet={`${mediaUrl(product.image)} 640w`}
            sizes="(max-width: 767px) 100vw, 50vw"
            alt={product.alt || `${product.title} — фото товара`}
            width="640"
            height="480"
          />
        </div>

        <div className="product-page__info">
          <p className="product-page__brand">{product.brand}</p>
          <h1 className="product-page__title">{product.title}</h1>

          <div className="product-page__rating">
            <span className="product-page__stars" aria-hidden="true">{getStarsText(product.rating)}</span>
            <span>{Number(product.rating).toFixed(1)}</span>
            <span className="product-page__rating-note">
              {`· ${product.reviewCount} ${getReviewsWord(product.reviewCount)}`}
            </span>
          </div>

          <div className="product-page__price-row">
            <span className="product-page__price">{formatPrice(finalPrice)}</span>
            {product.oldPrice ? (
              <span className="product-page__old">{formatPrice(product.oldPrice)}</span>
            ) : null}
            {product.discountPercent > 0 ? (
              <span className="product-page__discount">{`-${product.discountPercent}%`}</span>
            ) : null}
          </div>

          <p
            className={
              isInStock
                ? 'product-page__availability'
                : 'product-page__availability product-page__availability--out'
            }
          >
            {getProductStatus(product)}
          </p>

          <p className="product-page__text">{product.description?.[0] || ''}</p>

          <div className="product-page__actions">
            <button
              className="button button--primary product-page__cart"
              type="button"
              onClick={handleAddToCart}
              disabled={!isInStock}
              aria-label={`Добавить ${product.title} в корзину`}
            >
              {isInStock ? 'В корзину' : 'Нет в наличии'}
            </button>
            <button
              className="button button--secondary"
              type="button"
              onClick={() => favorites.toggle(product.id)}
            >
              {isFavorite ? 'В избранном ✓' : 'В избранное'}
            </button>
          </div>

          <ul className="product-page__benefits">
            {benefits.map((benefit) => (
              <li key={benefit}>{benefit}</li>
            ))}
          </ul>
        </div>
      </article>

      <section className="section" aria-labelledby="description-title">
        <h2 className="section__title" id="description-title">Описание</h2>
        <div className="product-page__description">
          {(product.description || []).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="specs-title">
        <h2 className="section__title" id="specs-title">Характеристики</h2>

        <div className="table-wrapper">
          <table className="product-table">
            <caption>{`Характеристики: ${product.title}`}</caption>
            <thead>
              <tr>
                <th scope="col">Параметр</th>
                <th scope="col">Значение</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([name, value]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section" aria-labelledby="reviews-title">
        <h2 className="section__title" id="reviews-title">Отзывы покупателей</h2>

        <div className="reviews-grid">
          {(product.reviews || []).map((review) => (
            <article className="review-card" key={`${review.author}-${review.date}`}>
              <p className="review-card__author">{review.author}</p>
              <span className="review-card__stars" aria-hidden="true">{getStarsText(review.rating)}</span>
              <span className="visually-hidden">{`Оценка: ${review.rating} из 5`}</span>
              <p className="review-card__date">{review.date}</p>
              <p className="review-card__text">{review.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="similar-title">
        <h2 className="section__title" id="similar-title">Похожие товары</h2>

        <div className="products-grid">
          {similarProducts.map((similar) => (
            <ProductCard product={similar} key={similar.id} />
          ))}
        </div>
      </section>
    </>
  );
}
