import { useEffect, useState } from 'react';

import { mockOrders, statusLabels } from '../data/profile.js';
import { getOrders } from '../lib/orders.js';
import { formatPrice } from '../lib/utils.js';

function formatDate(value) {
  return new Date(value).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function AccountOrdersBlock() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    setOrders(getOrders());
    document.title = 'Личный кабинет — ByteShop';
  }, []);

  return (
    <>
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
            <span className={order.status === 'done' ? 'account-status account-status--done' : 'account-status account-status--work'}>
              {statusLabels[order.status]}
            </span>
          </li>
        ))}
      </ul>

      <p className="account-note">
        Не нашли нужную заявку? <a href="contacts.html">Свяжитесь с нами</a> — поможем восстановить историю заказов.
      </p>
    </>
  );
}
