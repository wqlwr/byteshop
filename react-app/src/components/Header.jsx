import { Link, NavLink } from 'react-router-dom';

import { useCart } from '../context/CartContext.jsx';
import { useFavorites } from '../context/FavoritesContext.jsx';

const navItems = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/about', label: 'О нас' },
  { to: '/contacts', label: 'Контакты' },
];

export default function Header() {
  const cart = useCart();
  const favorites = useFavorites();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="site-header__logo" to="/">
          <span className="site-header__logo-icon" aria-hidden="true">B</span>
          ByteShop
        </Link>

        <nav className="site-nav" aria-label="Основная навигация">
          <ul className="site-nav__list">
            {navItems.map((item) => (
              <li className="site-nav__item" key={item.to}>
                <NavLink
                  className={({ isActive }) =>
                    isActive ? 'site-nav__link site-nav__link--active' : 'site-nav__link'
                  }
                  to={item.to}
                  end={item.end}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <Link
            className="icon-button site-header__cart"
            to="/cart"
            aria-label={`Корзина, товаров: ${cart.count}`}
          >
            <span className="icon-button__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true">
                <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6" />
                <circle cx="9" cy="20" r="1.3" />
                <circle cx="17" cy="20" r="1.3" />
              </svg>
            </span>
            <span className="site-header__cart-count" data-cart-count aria-hidden="true">
              {cart.count}
            </span>
          </Link>

          <Link className="icon-button site-header__fav" to="/favorites" aria-label="Избранное">
            <span className="icon-button__icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" focusable="false" aria-hidden="true">
                <path d="M19.5 12.57 12 20l-7.5-7.43a5 5 0 1 1 7.5-6.57 5 5 0 1 1 7.5 6.57Z" />
              </svg>
            </span>
            <span className="site-header__fav-count" data-fav-count aria-hidden="true">
              {favorites.count}
            </span>
          </Link>

          <Link
            className="button button--ghost site-header__account"
            to="/account"
            aria-label="Личный кабинет"
          >
            <span className="site-header__account-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false" aria-hidden="true">
                <path d="M12 12.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
                <path d="M5 20c.7-3.4 3.6-5.5 7-5.5s6.3 2.1 7 5.5" />
              </svg>
            </span>
            <span className="site-header__account-text">Личный кабинет</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
