import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import HomeStats from '../components/HomeStats.jsx';
import OrderDialog from '../components/OrderDialog.jsx';
import { mediaUrl } from '../lib/utils.js';

export default function HomePage() {
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    document.title = 'ByteShop — ПК комплектующие и готовые сборки';
  }, []);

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
            <button
              className="button button--secondary"
              type="button"
              onClick={() => setDialogOpen(true)}
            >
              Быстрая заявка
            </button>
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

      <OrderDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </>
  );
}
