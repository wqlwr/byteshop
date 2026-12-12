// Утилиты расчёта и форматирования.
// Логика повторяет функции из js/main.js, чтобы цены и статусы совпадали.

export function formatPrice(price) {
  const numericPrice = Number(price);

  if (!Number.isFinite(numericPrice) || numericPrice < 0) return '0 ₽';

  return `${numericPrice.toLocaleString('ru-RU')} ₽`;
}

export function calculateDiscount(price, discountPercent) {
  const numericPrice = Number(price);
  const numericDiscount = Number(discountPercent);

  if (!Number.isFinite(numericPrice) || !Number.isFinite(numericDiscount)) return 0;

  return (numericPrice * numericDiscount) / 100;
}

export function calculateFinalPrice(price, discountPercent) {
  const numericPrice = Number(price);
  const discountValue = calculateDiscount(numericPrice, discountPercent);
  const finalPrice = numericPrice - discountValue;

  if (!(discountValue > 0)) return Math.round(finalPrice);

  return Math.round(finalPrice / 10) * 10;
}

export function getProductStatus(product) {
  if (product.isAvailable === true && product.price > 0) return 'В наличии';

  return 'Нет в наличии';
}

export function getBadgeText(product) {
  if (product.badge === 'hit') return 'Хит';
  if (product.badge === 'new') return 'Новинка';
  if (product.badge === 'discount') return `-${product.discountPercent}%`;

  return '';
}

export function getStarsText(rating) {
  const filled = Math.round(Number(rating)) || 0;
  const stars = Math.min(Math.max(filled, 0), 5);

  return '★'.repeat(stars) + '☆'.repeat(5 - stars);
}

export function getReviewsWord(count) {
  const lastTwo = Math.abs(Number(count)) % 100;
  const lastOne = lastTwo % 10;

  if (lastTwo > 10 && lastTwo < 20) return 'отзывов';
  if (lastOne === 1) return 'отзыв';
  if (lastOne >= 2 && lastOne <= 4) return 'отзыва';

  return 'отзывов';
}

// Картинки лежат в /img относительно корня сайта,
// а сборка React находится в /react — поэтому поднимаемся на уровень выше base.
export function mediaUrl(path) {
  return `${import.meta.env.BASE_URL}../${path}`;
}

export function pluralOrders(count) {
  const lastTwo = Math.abs(Number(count)) % 100;
  const lastOne = lastTwo % 10;

  if (lastTwo > 10 && lastTwo < 20) return 'заказов';
  if (lastOne === 1) return 'заказ';
  if (lastOne >= 2 && lastOne <= 4) return 'заказа';

  return 'заказов';
}
