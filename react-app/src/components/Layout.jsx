import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import ChatWidget from './ChatWidget.jsx';
import Header from './Header.jsx';
import SiteFooter from './SiteFooter.jsx';
import ScrollToTopButton from './ScrollToTopButton.jsx';

export default function Layout() {
  const { pathname } = useLocation();

  // При смене страницы возвращаемся к началу.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const handleSkip = (event) => {
    event.preventDefault();
    const main = document.getElementById('main');

    if (!main) return;

    main.focus();
    main.scrollIntoView();
  };

  return (
    <>
      <a className="skip-link" href="#main" onClick={handleSkip}>
        Перейти к содержимому
      </a>

      <Header />

      <main id="main" className="main" tabIndex={-1}>
        <Outlet />
      </main>

      <SiteFooter />
      <ScrollToTopButton />
      <ChatWidget />
    </>
  );
}
