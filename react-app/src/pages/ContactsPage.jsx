import { useEffect } from 'react';
import { Link } from 'react-router-dom';

import RequestForm from '../components/RequestForm.jsx';

export default function ContactsPage() {
  useEffect(() => {
    document.title = 'Контакты — ByteShop';
  }, []);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">Контакты</span>
      </nav>

      <section className="page-head">
        <h1>Контакты</h1>
        <p>Свяжитесь с нами удобным способом или оставьте заявку через форму.</p>
      </section>

      <section className="contacts-grid" aria-label="Контактная информация">
        <article className="contact-card">
          <h2 className="contact-card__title">Телефон</h2>
          <p><a href="tel:+74951234567">+7 (495) 123-45-67</a></p>
          <p className="contact-card__note">Ежедневно 10:00–20:00</p>
        </article>

        <article className="contact-card">
          <h2 className="contact-card__title">E-mail</h2>
          <p><a href="mailto:support@byteshop.ru">support@byteshop.ru</a></p>
          <p className="contact-card__note">Отвечаем в течение часа</p>
        </article>

        <article className="contact-card">
          <h2 className="contact-card__title">Адрес</h2>
          <p>Москва, Волгоградский проспект, 24</p>
          <p className="contact-card__note">Шоурум и пункт выдачи</p>
        </article>

        <article className="contact-card">
          <h2 className="contact-card__title">Соцсети</h2>
          <p>
            <a href="#">Telegram</a> · <a href="#">VK</a> · <a href="#">YouTube</a>
          </p>
          <p className="contact-card__note">Новости, акции и обзоры</p>
        </article>
      </section>

      <section className="section" aria-labelledby="map-title">
        <h2 className="section__title" id="map-title">Карта</h2>

        <div className="contacts-map">
          <iframe
            className="contacts-map__iframe"
            src="https://yandex.ru/map-widget/v1/?text=Москва%2C%20Волгоградский%20проспект%2C%2024&z=15"
            title="Карта расположения магазина ByteShop"
            loading="lazy"
            allowFullScreen
          />
        </div>
      </section>

      <section className="section" aria-labelledby="feedback-title">
        <h2 className="section__title" id="feedback-title">Обратная связь</h2>
        <RequestForm idPrefix="feedback" />
      </section>
    </>
  );
}
