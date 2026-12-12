import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import { mockOrders, profile, statusLabels } from '../data/profile.js';
import { getOrders } from '../lib/orders.js';
import { formatPrice } from '../lib/utils.js';

function formatDate(value) {
  return new Date(value).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function AccountPage() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    document.title = 'Личный кабинет — ByteShop';
    setOrders(getOrders());
  }, []);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">Личный кабинет</span>
      </nav>

      <section className="page-head">
        <h1>Личный кабинет</h1>
        <p>Данные профиля, статусы заявок и быстрый доступ к оформлению нового заказа.</p>
      </section>

      <div className="account-layout">
        <aside className="account-card" aria-labelledby="account-profile-title">
          <h2 className="visually-hidden" id="account-profile-title">Профиль</h2>

          <div className="account-profile">
            <span className="account-profile__avatar" aria-hidden="true">{profile.initial}</span>
            <div className="account-profile__info">
              <p className="account-profile__name">{profile.name}</p>
              <p className="account-profile__mail">{profile.email}</p>
            </div>
          </div>

          <dl className="account-facts">
            <div className="account-facts__row">
              <dt>Телефон</dt>
              <dd>{profile.phone}</dd>
            </div>
            <div className="account-facts__row">
              <dt>Статус</dt>
              <dd>{profile.status}</dd>
            </div>
            <div className="account-facts__row">
              <dt>Бонусов на счету</dt>
              <dd>{profile.bonuses}</dd>
            </div>
          </dl>

          <div className="account-actions">
            <Link className="button button--primary" to="/order">Новая заявка</Link>
            <Link className="button button--ghost" to="/">Выйти</Link>
          </div>
        </aside>

        <section className="account-card" aria-labelledby="account-orders-title">
          <h2 className="account-card__title" id="account-orders-title">Мои заявки</h2>

          <ul className="account-orders">
            {orders.map((order) => (
              <li className="account-order" key={order.id}>
                <div className="account-order__text">
                  <p className="account-order__title">
                    {order.items && order.items.length > 0
                      ? order.items.map((item) => `${item.title} × ${item.qty}`).join(', ')
                      : 'Заказ'}
                  </p>
                  <p className="account-order__meta">
                    {`Заказ ${order.id} · ${formatDate(order.createdAt)} · ${formatPrice(order.total)}`}
                  </p>
                </div>
                <span className="account-status account-status--work">{statusLabels.new}</span>
              </li>
            ))}

            {mockOrders.map((order) => (
              <li className="account-order" key={order.id}>
                <div className="account-order__text">
                  <p className="account-order__title">{order.title}</p>
                  <p className="account-order__meta">{`Заявка №${order.id} · ${formatDate(order.createdAt)}`}</p>
                </div>
                <span
                  className={
                    order.status === 'done'
                      ? 'account-status account-status--done'
                      : 'account-status account-status--work'
                  }
                >
                  {statusLabels[order.status]}
                </span>
              </li>
            ))}
          </ul>

          <p className="account-note">
            Не нашли нужную заявку? <Link to="/contacts">Свяжитесь с нами</Link> — поможем восстановить историю заказов.
          </p>
        </section>
      </div>
    </>
  );
}
