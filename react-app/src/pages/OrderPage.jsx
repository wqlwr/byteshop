import { useEffect } from 'react';
import { Link } from 'react-router-dom';

import RequestForm from '../components/RequestForm.jsx';

export default function OrderPage() {
  useEffect(() => {
    document.title = 'Заявка — ByteShop';
  }, []);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">Заявка</span>
      </nav>

      <section className="page-head">
        <h1>Оформление заявки</h1>
        <p>Заполните форму — поможем с выбором, сборкой и доставкой.</p>
      </section>

      <div className="order-layout">
        <section className="order-form-card" aria-labelledby="order-title">
          <h2 className="visually-hidden" id="order-title">Форма заявки</h2>
          <RequestForm idPrefix="order" />
        </section>

        <aside className="order-aside" aria-label="Дополнительная информация">
          <article className="order-info">
            <h2>Почему это удобно</h2>
            <ul className="order-info__list">
              <li>Проверим совместимость комплектующих.</li>
              <li>Подберём конфигурацию под бюджет.</li>
              <li>Соберём и протестируем систему.</li>
              <li>Дадим гарантию 3 года на сборку.</li>
            </ul>
          </article>

          <article className="order-info">
            <h2>Контакты для быстрой связи</h2>
            <p>Телефон: <a href="tel:+74951234567">+7 (495) 123-45-67</a></p>
            <p>E-mail: <a href="mailto:support@byteshop.ru">support@byteshop.ru</a></p>
            <p>Режим работы: ежедневно 10:00–20:00</p>
          </article>
        </aside>
      </div>
    </>
  );
}
