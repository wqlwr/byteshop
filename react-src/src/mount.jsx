import { createRoot } from 'react-dom/client';

import AccountOrdersBlock from './components/AccountOrdersBlock.jsx';
import CartBlock from './components/CartBlock.jsx';
import CatalogBlock from './components/CatalogBlock.jsx';
import ChatWidget from './components/ChatWidget.jsx';
import FaqBlock from './components/FaqBlock.jsx';
import FavoritesBlock from './components/FavoritesBlock.jsx';
import FormBlock from './components/FormBlock.jsx';
import HitsBlock from './components/HitsBlock.jsx';
import ProductBlock from './components/ProductBlock.jsx';
import { CartProvider } from './context/CartContext.jsx';
import { FavoritesProvider } from './context/FavoritesContext.jsx';

// На каждой странице монтируем только те блоки, контейнеры которых есть в разметке.
const mounts = [
  ['catalog-root', CatalogBlock, {}],
  ['hits-root', HitsBlock, {}],
  ['product-root', ProductBlock, {}],
  ['cart-root', CartBlock, {}],
  ['favorites-root', FavoritesBlock, {}],
  ['account-orders-root', AccountOrdersBlock, {}],
  ['order-form-root', FormBlock, { idPrefix: 'order' }],
  ['contacts-form-root', FormBlock, { idPrefix: 'feedback' }],
  ['faq-root', FaqBlock, {}],
  ['chat-root', ChatWidget, {}],
];

function mountAll() {
  mounts.forEach(([id, Component, props]) => {
    const container = document.getElementById(id);

    if (!container) return;

    createRoot(container).render(
      <CartProvider>
        <FavoritesProvider>
          <Component {...props} />
        </FavoritesProvider>
      </CartProvider>
    );
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountAll);
} else {
  mountAll();
}
