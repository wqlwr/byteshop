import { Link } from 'react-router-dom';

const pinIcon = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true">
    <path d="M12 21c-4.4-4.4-7-7.4-7-10.8a7 7 0 1 1 14 0c0 3.4-2.6 6.4-7 10.8Z" />
    <path d="M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
  </svg>
);

const phoneIcon = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true">
    <path d="M5.5 4h3l1.6 4-2.1 1.4a11.5 11.5 0 0 0 5.6 5.6L15 12.9l4 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.5 6.2 2 2 0 0 1 5.5 4Z" />
  </svg>
);

const clockIcon = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true">
    <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
    <path d="M12 7.5V12l3 1.8" />
  </svg>
);

const mailIcon = (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true">
    <path d="M4 5.5h16v13H4z" />
    <path d="m4.5 6.5 7.5 5.5 7.5-5.5" />
  </svg>
);

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Link className="site-footer__logo" to="/">
            <span className="site-footer__logo-icon" aria-hidden="true">B</span>
            ByteShop
          </Link>
          <p className="site-footer__description">
            Магазин ПК-комплектующих и готовых сборок. Техника для игр, работы и творчества.
          </p>
        </div>

        <nav className="site-footer__column" aria-label="Навигация">
          <p className="site-footer__title">Навигация</p>
          <ul className="site-footer__list">
            <li><Link to="/">Главная</Link></li>
            <li><Link to="/catalog">Каталог</Link></li>
            <li><Link to="/order">Заявка</Link></li>
            <li><Link to="/about">О нас</Link></li>
          </ul>
        </nav>

        <nav className="site-footer__column" aria-label="Каталог">
          <p className="site-footer__title">Каталог</p>
          <ul className="site-footer__list">
            <li><Link to="/catalog?category=gpu">Видеокарты</Link></li>
            <li><Link to="/catalog?category=cpu">Процессоры</Link></li>
            <li><Link to="/catalog?category=mb">Материнские платы</Link></li>
            <li><Link to="/catalog?category=ssd">Память и SSD</Link></li>
          </ul>
        </nav>

        <div className="site-footer__column">
          <p className="site-footer__title">Контакты</p>
          <address className="site-footer__contacts">
            <p className="site-footer__contact">
              <span className="site-footer__icon" aria-hidden="true">{pinIcon}</span>
              <span>Москва, Волгоградский проспект, 24</span>
            </p>
            <p className="site-footer__contact">
              <span className="site-footer__icon" aria-hidden="true">{phoneIcon}</span>
              <a href="tel:+74951234567">+7 (495) 123-45-67</a>
            </p>
            <p className="site-footer__contact">
              <span className="site-footer__icon" aria-hidden="true">{clockIcon}</span>
              <span>Ежедневно 10:00–20:00</span>
            </p>
            <p className="site-footer__contact">
              <span className="site-footer__icon" aria-hidden="true">{mailIcon}</span>
              <a href="mailto:support@byteshop.ru">support@byteshop.ru</a>
            </p>
          </address>

          <div className="site-footer__social">
            <a href="#" aria-label="Telegram">Telegram</a>
            <a href="#" aria-label="VK">VK</a>
            <a href="#" aria-label="YouTube">YouTube</a>
          </div>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>© 2026 ByteShop. Все права защищены.</p>
      </div>
    </footer>
  );
}
