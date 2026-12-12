import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import HomeStats from '../components/HomeStats.jsx';
import { BoltIcon, CheckIcon, RefreshIcon, ToolIcon } from '../components/Icons.jsx';
import OrderDialog from '../components/OrderDialog.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { categories, products } from '../data/products.js';
import { mediaUrl } from '../lib/utils.js';

const categoryCodes = { cpu: 'CPU', gpu: 'GPU', mb: 'MB', ram: 'RAM', ssd: 'SSD', psu: 'PSU' };
const featuredIds = [4, 1, 9, 11];

const features = [
  {
    icon: <CheckIcon />,
    title: 'Проверенные бренды',
    text: 'Только официальные поставки и гарантия производителя.',
  },
  {
    icon: <BoltIcon />,
    title: 'Быстрая доставка',
    text: 'Отправляем заказы в течение 12 часов после оплаты.',
  },
  {
    icon: <ToolIcon />,
    title: 'Сборка и настройка',
    text: 'Поможем с совместимостью и соберём ПК под ключ.',
  },
  {
    icon: <RefreshIcon />,
    title: 'Гарантия 3 года',
    text: 'На готовые сборки и профессиональную диагностику.',
  },
];

export default function HomePage() {
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    document.title = 'ByteShop — ПК комплектующие и готовые сборки';
  }, []);

  const featured = featuredIds
    .map((id) => products.find((product) => product.id === id))
    .filter(Boolean);

  return (
    <>
      <section className="hero">
        <div className="hero__content">
          <p className="hero__badge">Видеокарты RTX 50-серии уже в наличии!</p>
          <h1 className="hero__title">Собери ПК по выгодной цене</h1>
          <p className="hero__text">
            Комплектующие, готовые сборки и периферия для гейминга, работы и творчества.
            Только проверенные бренды, честные характеристики и быстрая доставка.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
            <Link className="button button--secondary" to="/order">Готовые сборки</Link>
          </div>
        </div>

        <div className="hero__showcase">
          <img
            className="hero__image"
            src={mediaUrl('img/pc-hero.jpg')}
            alt="Игровой ПК в чёрном корпусе с голубой подсветкой"
            width="714"
            height="712"
          />
        </div>
      </section>

      <HomeStats />

      <section className="section" aria-labelledby="categories-title">
        <div className="section__header">
          <div>
            <h2 className="section__title" id="categories-title">Категории</h2>
            <p className="section__subtitle">Всё для сборки и апгрейда — в одном месте.</p>
          </div>
          <Link className="section__link" to="/catalog">Смотреть все →</Link>
        </div>

        <div className="categories-grid">
          {Object.entries(categories).map(([key, label]) => (
            <Link className="category-card" to={`/catalog?category=${key}`} key={key}>
              <span className="category-card__code" aria-hidden="true">{categoryCodes[key]}</span>
              <span className="category-card__title">{label}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="popular-title">
        <div className="section__header">
          <div>
            <h2 className="section__title" id="popular-title">Хиты продаж</h2>
            <p className="section__subtitle">Самые популярные комплектующие у наших покупателей.</p>
          </div>
          <Link className="section__link" to="/catalog">Смотреть все →</Link>
        </div>

        <div className="products-grid" id="featured-grid">
          {featured.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="features-title">
        <div className="section__header">
          <div>
            <h2 className="section__title" id="features-title">Почему ByteShop</h2>
            <p className="section__subtitle">Сервис, который делает апгрейд простым.</p>
          </div>
        </div>

        <div className="features-grid">
          {features.map((feature) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-card__icon" aria-hidden="true">{feature.icon}</span>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__text">{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="build-banner" aria-labelledby="action-title">
        <div className="build-banner__content">
          <h2 className="build-banner__title" id="action-title">Соберём ПК под ваши задачи</h2>
          <p className="build-banner__text">
            Оставьте заявку — подберём комплектующие под бюджет и игры, проверим совместимость
            и соберём систему с гарантией 3 года.
          </p>
          <div className="about-actions">
            <Link className="button button--primary" to="/catalog">Перейти в каталог</Link>
            <button
              className="button button--secondary"
              type="button"
              onClick={() => setDialogOpen(true)}
            >
              Быстрая заявка
            </button>
          </div>
        </div>
      </section>

      <OrderDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </>
  );
}
