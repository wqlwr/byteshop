// Общие помощники для статических страниц.
// Фичи (каталог, товар, корзина, избранное, кабинет, чат, формы, FAQ) работают на React.

const CART_KEY = 'byteshop-cart';
const FAVORITES_KEY = 'byteshop-favorites';

function readList(key) {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

// Счётчики в шапке читаются из общего хранилища.
function syncCounters() {
  const cart = readList(CART_KEY).reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
  const favorites = readList(FAVORITES_KEY).length;

  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = cart;
  });

  document.querySelectorAll('[data-fav-count]').forEach((el) => {
    el.textContent = favorites;
  });

  const cartLink = document.querySelector('.site-header__cart');
  if (cartLink) cartLink.setAttribute('aria-label', `Корзина, товаров: ${cart}`);
}

// Уведомление внизу экрана.
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  window.clearTimeout(showToast.timerId);
  showToast.timerId = window.setTimeout(() => {
    toast.hidden = true;
  }, 2500);
}

window.showToast = showToast;

// Анимация показателей на главной.
function animateStats() {
  const counters = document.querySelectorAll('[data-count-to]');
  if (counters.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const format = (value, suffix) => `${Math.round(value).toLocaleString('ru-RU').replace(/\u00A0/g, ' ')}${suffix}`;

  counters.forEach((counter) => {
    const target = Number(counter.dataset.countTo);
    const suffix = counter.dataset.countSuffix || '';

    if (!Number.isFinite(target)) return;

    if (prefersReducedMotion) {
      counter.textContent = format(target, suffix);
      return;
    }

    const start = () => {
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / 900, 1);
        counter.textContent = format(target * (1 - (1 - progress) ** 3), suffix);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        start();
      });
    }, { threshold: 0.4 });

    observer.observe(counter);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  syncCounters();
  animateStats();

  const dialog = document.getElementById('order-dialog');
  const closeButton = document.getElementById('close-order-dialog');

  if (dialog && closeButton) {
    closeButton.addEventListener('click', () => dialog.close());
  }
});

// React-блоки сообщают об изменении корзины/избранного.
window.addEventListener('byteshop:storage', syncCounters);
