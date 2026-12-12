import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import { useCart } from '../context/CartContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { products } from '../data/products.js';
import { addOrder, createOrderNumber } from '../lib/orders.js';
import { calculateFinalPrice, formatPrice, mediaUrl } from '../lib/utils.js';

export default function CartPage() {
  const cart = useCart();
  const { showToast } = useToast();

  const formRef = useRef(null);
  const successTimerRef = useRef(null);
  const [successVisible, setSuccessVisible] = useState(false);

  useEffect(() => {
    document.title = 'Корзина — ByteShop';
  }, []);

  useEffect(() => () => window.clearTimeout(successTimerRef.current), []);

  const rows = cart.items
    .map((item) => {
      const product = products.find((candidate) => candidate.id === item.id);

      if (!product) return null;

      return {
        ...item,
        product,
        unitPrice: calculateFinalPrice(product.price, product.discountPercent),
      };
    })
    .filter(Boolean);

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const data = new FormData(form);

    addOrder({
      id: createOrderNumber(),
      createdAt: new Date().toISOString(),
      customer: {
        name: String(data.get('name') || '').trim(),
        phone: String(data.get('phone') || '').trim(),
        comment: String(data.get('comment') || '').trim(),
      },
      items: rows.map((row) => ({
        id: row.product.id,
        title: row.product.title,
        qty: row.qty,
        price: row.unitPrice,
      })),
      total: cart.total,
    });

    cart.clear();
    form.reset();
    setSuccessVisible(true);
    showToast('Заказ оформлен!');

    window.clearTimeout(successTimerRef.current);
    successTimerRef.current = window.setTimeout(() => setSuccessVisible(false), 3000);
  };

  const isEmpty = rows.length === 0;

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">Корзина</span>
      </nav>

      <section className="page-head">
        <h1>Корзина</h1>
        <p>Проверьте состав заказа, измените количество и оформите покупку.</p>
      </section>

      <section className="section" aria-labelledby="cart-items-title">
        <h2 className="visually-hidden" id="cart-items-title">Товары в корзине</h2>

        <div className="cart-list" id="cart-list">
          {rows.map((row) => (
            <article className="cart-item" key={row.product.id}>
              <Link
                className="cart-item__media"
                to={`/product/${row.product.id}`}
                tabIndex={-1}
                aria-label={row.product.title}
              >
                <img
                  className="cart-item__image"
                  src={mediaUrl(row.product.image)}
                  alt={row.product.alt || `${row.product.title} — фото товара`}
                  width="96"
                  height="72"
                  loading="lazy"
                />
              </Link>

              <div className="cart-item__info">
                <h3 className="cart-item__title">
                  <Link to={`/product/${row.product.id}`}>{row.product.title}</Link>
                </h3>
                <p className="cart-item__brand">{row.product.brand}</p>
                <p className="cart-item__price">{`${formatPrice(row.unitPrice)} за штуку`}</p>
              </div>

              <div className="cart-item__qty">
                <button
                  className="cart-item__qty-button"
                  type="button"
                  onClick={() => cart.setQty(row.product.id, row.qty - 1)}
                  aria-label={`Уменьшить количество: ${row.product.title}`}
                >
                  −
                </button>
                <span className="cart-item__qty-value">{row.qty}</span>
                <button
                  className="cart-item__qty-button"
                  type="button"
                  onClick={() => cart.setQty(row.product.id, row.qty + 1)}
                  aria-label={`Увеличить количество: ${row.product.title}`}
                >
                  +
                </button>
              </div>

              <p className="cart-item__sum">{formatPrice(row.unitPrice * row.qty)}</p>

              <button
                className="cart-item__remove"
                type="button"
                onClick={() => cart.remove(row.product.id)}
                aria-label="Убрать из корзины"
              >
                ×
              </button>
            </article>
          ))}
        </div>

        <div className="cart-empty" id="cart-empty" hidden={!isEmpty}>
          <p className="cart-empty__text">Корзина пуста</p>
          <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
        </div>

        <div className="cart-total" id="cart-total" hidden={isEmpty}>
          <p className="cart-total__label">Итого</p>
          <p className="cart-total__value" id="cart-total-value">{formatPrice(cart.total)}</p>
        </div>
      </section>

      <section className="section cart-checkout" aria-labelledby="cart-checkout-title">
        <h2 className="section__title" id="cart-checkout-title">Оформление заказа</h2>

        <form className="order-form order-form--page" id="cart-form" ref={formRef} onSubmit={handleSubmit}>
          <div className="order-form__field">
            <label className="order-form__label" htmlFor="cart-name">Имя</label>
            <input
              className="order-form__input"
              id="cart-name"
              name="name"
              type="text"
              minLength="2"
              autoComplete="name"
              required
            />
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="cart-phone">Телефон</label>
            <input
              className="order-form__input"
              id="cart-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
            />
            <span className="order-form__hint">Формат: +7 (900) 000-00-00</span>
          </div>

          <div className="order-form__field">
            <label className="order-form__label" htmlFor="cart-comment">Комментарий</label>
            <textarea className="order-form__textarea" id="cart-comment" name="comment" rows="4" />
          </div>

          <div className="order-form__field">
            <label className="order-form__label order-form__label--checkbox" htmlFor="cart-consent">
              <input className="order-form__checkbox" id="cart-consent" name="consent" type="checkbox" required />
              Я согласен на обработку данных
            </label>
          </div>

          <div className="order-form__actions">
            <button className="button button--primary" type="submit">Оформить заказ</button>
          </div>
        </form>

        {successVisible ? (
          <p className="success-message" id="success-message" role="status">
            Заказ оформлен! Мы свяжемся с вами для подтверждения.
          </p>
        ) : null}
      </section>
    </>
  );
}
