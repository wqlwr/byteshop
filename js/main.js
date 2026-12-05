// Основной скрипт магазина ByteShop.
// Здесь подключаются функции из ПЗ №15, рендер каталога,
// фильтрация, поиск, сортировка, корзина, модальное окно и валидация формы.
// ARIA проставляется только там, где обычного HTML недостаточно.

// Сообщаем в консоль, что файл подключён.
console.log('Файл main.js подключён');

// ===============================
// Функции из практической работы №15
// ===============================

// Функция форматирования цены.
function formatPrice(price) {
  const numericPrice = Number(price);

  // Проверяем, что цена является корректным числом.
  if (!Number.isFinite(numericPrice) || numericPrice < 0) {
    return '0 ₽';
  }

  return `${numericPrice.toLocaleString('ru-RU')} ₽`;
}

// Функция расчёта размера скидки.
function calculateDiscount(price, discountPercent) {
  const numericPrice = Number(price);
  const numericDiscountPercent = Number(discountPercent);

  if (!Number.isFinite(numericPrice) || !Number.isFinite(numericDiscountPercent)) {
    return 0;
  }

  // Арифметические операторы: умножение и деление.
  return numericPrice * numericDiscountPercent / 100;
}

// Функция расчёта итоговой цены после скидки.
function calculateFinalPrice(price, discountPercent) {
  const numericPrice = Number(price);
  const discountValue = calculateDiscount(numericPrice, discountPercent);
  const finalPrice = numericPrice - discountValue;

  // Цену без скидки оставляем как есть.
  if (!(discountValue > 0)) return Math.round(finalPrice);

  // Цену со скидкой округляем до 10 ₽,
  // чтобы не появлялись суммы вида 89 991 ₽.
  return Math.round(finalPrice / 10) * 10;
}

// Функция определения статуса товара.
function getProductStatus(productItem) {
  // Логический оператор && и операторы сравнения.
  if (productItem.isAvailable === true && productItem.price > 0) {
    return 'В наличии';
  }

  return 'Нет в наличии';
}

// Функция формирования краткого описания товара.
function createProductSummary(productItem) {
  const finalPrice = calculateFinalPrice(productItem.price, productItem.discountPercent);
  const status = getProductStatus(productItem);

  // Оператор сравнения.
  const hasDiscount = productItem.discountPercent > 0;

  let summary = `${productItem.title}: ${formatPrice(finalPrice)}. Статус: ${status}.`;

  if (hasDiscount) {
    summary += ` Скидка: ${productItem.discountPercent}%.`;
  }

  return summary;
}

// ===============================
// Проверка объекта товара и вывод в консоль
// ===============================
if (typeof product !== 'undefined') {
  console.log('Объект товара из data.js:');
  console.log(product);
  console.table(product);

  console.log('Цена:', formatPrice(product.price));
  console.log('Скидка:', calculateDiscount(product.price, product.discountPercent));
  console.log('Итоговая цена:', calculateFinalPrice(product.price, product.discountPercent));
  console.log('Статус:', getProductStatus(product));
  console.log('Краткое описание:', createProductSummary(product));
}

// ===============================
// Вспомогательные функции доступности
// ===============================

// Текст только для скринридера. Класс .visually-hidden уже есть в style.css.
function createScreenReaderText(text) {
  const span = document.createElement('span');
  span.className = 'visually-hidden';
  span.textContent = text;
  return span;
}

// Записываем значение вместе со скрытой подписью.
// Без подписи скринридер читает две цены подряд и не понимает, где какая.
function setLabelledValue(element, label, value) {
  element.textContent = '';
  element.appendChild(createScreenReaderText(label));
  element.appendChild(document.createTextNode(value));
}

// Декоративные элементы: эмодзи и инициалы не должны читаться вслух.
// Скринридер озвучивает 📍 как «round pushpin», а 🛒 — как «shopping trolley».
function markDecorativeElements() {
  const decorativeSelectors = [
    '.site-footer__icon',
    '.feature-card__icon',
    '.chat-button__icon',
    '.icon-button__icon',
    '.category-card__code',
    '.team-card__avatar',
    '.account-profile__avatar',
    '[data-cart-count]'
  ];

  document.querySelectorAll(decorativeSelectors.join(', ')).forEach((element) => {
    element.setAttribute('aria-hidden', 'true');
  });
}

// Звёзды в отзывах — это оценка, а не текст. Прячем символы
// и добавляем рядом текстовую расшифровку «Оценка: 5 из 5».
function describeReviewStars() {
  document.querySelectorAll('.review-card__stars').forEach((element) => {
    if (element.dataset.described === 'true') return;

    // В разметке уже стоит готовая подпись — дублировать её не нужно.
    const next = element.nextElementSibling;

    if (next && next.classList.contains('visually-hidden')) {
      element.setAttribute('aria-hidden', 'true');
      element.dataset.described = 'true';
      return;
    }

    const filled = (element.textContent.match(/★/g) || []).length;

    element.setAttribute('aria-hidden', 'true');
    element.dataset.described = 'true';

    const description = createScreenReaderText(`Оценка: ${filled} из 5`);
    element.parentNode.insertBefore(description, element.nextSibling);
  });
}

// Подписи блоков навигации и отметка текущей страницы.
// На странице несколько nav, поэтому без aria-label их не различить.
function improveNavigation() {
  const headerNav = document.querySelector('.site-nav');

  if (headerNav && !headerNav.hasAttribute('aria-label')) {
    headerNav.setAttribute('aria-label', 'Основная навигация');
  }

  const breadcrumbs = document.querySelector('nav.breadcrumbs');

  if (breadcrumbs && !breadcrumbs.hasAttribute('aria-label')) {
    breadcrumbs.setAttribute('aria-label', 'Хлебные крошки');
  }

  // Подвал: имя блока берём из его видимого заголовка.
  document.querySelectorAll('.site-footer nav').forEach((nav) => {
    if (nav.hasAttribute('aria-label')) return;

    const title = nav.querySelector('.site-footer__title');

    if (title) {
      nav.setAttribute('aria-label', title.textContent.trim());
    }
  });

  // Текущая страница определяется по адресу, чтобы не забыть атрибут в разметке.
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  document.querySelectorAll('.site-nav__link').forEach((link) => {
    if (link.getAttribute('href') === currentPage) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

// Живые области: без role="status" сообщение появляется молча.
function initStatusRegions() {
  const toast = document.getElementById('toast');

  if (toast) {
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.setAttribute('aria-atomic', 'true');
  }

  const successMessage = document.getElementById('success-message');

  if (successMessage) {
    successMessage.setAttribute('role', 'status');
    successMessage.setAttribute('aria-live', 'polite');
  }

  const emptyMessage = document.getElementById('catalog-empty');

  if (emptyMessage) {
    emptyMessage.setAttribute('role', 'status');
  }

  // Карта без title — это безымянный фрейм для скринридера.
  document.querySelectorAll('iframe').forEach((frame) => {
    if (!frame.hasAttribute('title')) {
      frame.setAttribute('title', 'Карта расположения магазина ByteShop');
    }
  });
}

// ===============================
// Состояние каталога
// ===============================
let currentCategory = 'all';
let currentSort = 'default';
let currentSearch = '';
let cartListenerAttached = false;

// ===============================
// Рендер карточки товара
// ===============================
function renderProductCard(item) {
  // Используем document.createElement, чтобы не применять innerHTML к данным.
  const article = document.createElement('article');
  article.className = 'product-card';

  // Ссылка-картинка дублирует ссылку-заголовок.
  // Даём ей имя и убираем из порядка Tab, чтобы не было двух одинаковых остановок.
  const media = document.createElement('a');
  media.className = 'product-card__media';
  media.href = `product.html?id=${item.id}`;
  media.tabIndex = -1;
  media.setAttribute('aria-label', item.title);

  const image = document.createElement('img');
  image.className = 'product-card__image';
  image.src = item.image;
  // alt хранится в data.js — там же, где остальные данные товара.
  image.alt = item.alt || `${item.title} — фото товара`;
  image.width = 640;
  image.height = 480;
  image.loading = 'lazy';
  image.srcset = `${item.image} 640w`;
  image.sizes = '(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw';
  media.appendChild(image);

  // Тело карточки.
  const body = document.createElement('div');
  body.className = 'product-card__body';

  const brand = document.createElement('p');
  brand.className = 'product-card__brand';
  brand.textContent = item.brand;

  const title = document.createElement('h3');
  title.className = 'product-card__title';

  const titleLink = document.createElement('a');
  titleLink.href = `product.html?id=${item.id}`;
  titleLink.textContent = item.title;
  title.appendChild(titleLink);

  // Список характеристик.
  const specs = document.createElement('ul');
  specs.className = 'product-card__specs';

  item.specs.forEach((spec) => {
    const li = document.createElement('li');
    li.textContent = spec;
    specs.appendChild(li);
  });

  // Футер карточки с ценой и кнопкой.
  const footer = document.createElement('div');
  footer.className = 'product-card__footer';

  const priceBlock = document.createElement('div');
  priceBlock.className = 'product-card__price';

  const currentPrice = document.createElement('span');
  currentPrice.className = 'product-card__current';
  setLabelledValue(
    currentPrice,
    'Цена: ',
    formatPrice(calculateFinalPrice(item.price, item.discountPercent))
  );
  priceBlock.appendChild(currentPrice);

  if (item.oldPrice && item.oldPrice > 0) {
    const oldPrice = document.createElement('span');
    oldPrice.className = 'product-card__old';
    setLabelledValue(oldPrice, 'Старая цена: ', formatPrice(item.oldPrice));
    priceBlock.appendChild(oldPrice);
  }

  // На кнопке только «+», поэтому имя задаём через aria-label.
  const cartButton = document.createElement('button');
  cartButton.className = 'product-card__cart';
  cartButton.type = 'button';
  cartButton.textContent = '+';
  cartButton.dataset.product = item.title;
  cartButton.dataset.productId = item.id;
  cartButton.setAttribute('aria-label', `Добавить ${item.title} в корзину`);

  footer.appendChild(priceBlock);
  footer.appendChild(cartButton);

  body.appendChild(brand);
  body.appendChild(title);
  body.appendChild(specs);
  body.appendChild(footer);

  article.appendChild(media);
  article.appendChild(body);

  // Сердечко «в избранное» — в левом верхнем углу карточки.
  const favoriteButton = document.createElement('button');
  favoriteButton.className = 'product-card__fav';
  favoriteButton.type = 'button';
  favoriteButton.dataset.productId = item.id;
  setFavoriteButtonState(favoriteButton, isFavorite(item.id));
  article.appendChild(favoriteButton);

  // Бейдж.
  if (item.badge) {
    const badge = document.createElement('span');
    badge.className = `product-card__badge product-card__badge--${item.badge}`;

    if (item.badge === 'hit') {
      badge.textContent = 'Хит';
    } else if (item.badge === 'new') {
      badge.textContent = 'Новинка';
    } else if (item.badge === 'discount') {
      // «-15%» само по себе непонятно на слух — добавляем слово «Скидка».
      setLabelledValue(badge, 'Скидка ', `-${item.discountPercent}%`);
    }

    article.appendChild(badge);
  }

  return article;
}

// ===============================
// Фильтрация, поиск, сортировка
// ===============================
function getFilteredProducts() {
  let list = products.slice();

  // Фильтр по категории.
  if (currentCategory !== 'all') {
    list = list.filter((item) => item.category === currentCategory);
  }

  // Поиск по названию.
  if (currentSearch.trim() !== '') {
    const query = currentSearch.trim().toLowerCase();
    list = list.filter((item) => item.title.toLowerCase().includes(query));
  }

  // Сортировка.
  if (currentSort === 'price-asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (currentSort === 'price-desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (currentSort === 'name') {
    list.sort((a, b) => a.title.localeCompare(b.title));
  }

  return list;
}

// ===============================
// Рендер каталога
// ===============================
function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  const empty = document.getElementById('catalog-empty');

  if (!grid) return;

  // Очищаем сетку.
  grid.innerHTML = '';

  const list = getFilteredProducts();

  if (list.length === 0) {
    if (empty) empty.hidden = false;
    return;
  }

  if (empty) empty.hidden = true;

  // Создаём карточки через document.createElement.
  list.forEach((item) => {
    const card = renderProductCard(item);
    grid.appendChild(card);
  });
}

// ===============================
// Корзина: хранение в localStorage
// ===============================
const CART_STORAGE_KEY = 'byteshop-cart';

// Читаем корзину: массив объектов вида { id, qty }.
function getCart() {
  try {
    const rawCart = localStorage.getItem(CART_STORAGE_KEY);
    const parsedCart = JSON.parse(rawCart);

    if (!Array.isArray(parsedCart)) return [];

    return parsedCart
      .filter((item) => item && Number.isInteger(Number(item.id)) && Number(item.qty) > 0)
      .map((item) => ({ id: Number(item.id), qty: Number(item.qty) }));
  } catch (error) {
    return [];
  }
}

// Сохраняем корзину в localStorage.
function saveCart(items) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

// Добавляем товар в корзину или увеличиваем количество.
function addToCart(id) {
  const productId = Number(id);

  if (!Number.isInteger(productId)) return;

  const items = getCart();
  const existingItem = items.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.qty += 1;
  } else {
    items.push({ id: productId, qty: 1 });
  }

  saveCart(items);
}

// Общее количество единиц товара в корзине.
function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

// Общая стоимость корзины с учётом скидок.
function getCartTotal() {
  return getCart().reduce((sum, cartItem) => {
    const item = products.find((productItem) => productItem.id === cartItem.id);

    if (!item) return sum;

    return sum + calculateFinalPrice(item.price, item.discountPercent) * cartItem.qty;
  }, 0);
}

// Счётчик в шапке считаем по данным из localStorage.
function updateCartCount() {
  const count = getCartCount();
  const counters = document.querySelectorAll('[data-cart-count]');

  counters.forEach((el) => {
    el.textContent = count;
  });

  // Число спрятано от скринридера, поэтому количество передаём в имени ссылки.
  document.querySelectorAll('.site-header__cart').forEach((link) => {
    link.setAttribute('aria-label', `Корзина, товаров: ${count}`);
  });
}

function showToast(message) {
  const toast = document.getElementById('toast');

  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  clearTimeout(showToast.timerId);
  showToast.timerId = setTimeout(() => {
    toast.hidden = true;
  }, 2500);
}

// Один обработчик на документ вместо перенавешивания после каждого рендера.
function attachCartButtons() {
  if (cartListenerAttached) return;

  cartListenerAttached = true;

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest('.product-card__cart, .product-page__cart');

    if (!button || button.disabled) return;

    const productId = Number(button.dataset.productId);
    const productName = button.dataset.product || 'Товар';

    if (!Number.isInteger(productId)) return;

    addToCart(productId);
    updateCartCount();
    showToast(`«${productName}» добавлен в корзину`);
  });
}

// ===============================
// Страница корзины (cart.html)
// ===============================

// Карточка одной позиции: миниатюра, ссылка, цена, количество, сумма, удаление.
function renderCartItem(cartItem) {
  const item = products.find((productItem) => productItem.id === cartItem.id);

  if (!item) return null;

  const unitPrice = calculateFinalPrice(item.price, item.discountPercent);

  const row = document.createElement('article');
  row.className = 'cart-item';

  // Миниатюра со ссылкой на товар.
  const mediaLink = document.createElement('a');
  mediaLink.className = 'cart-item__media';
  mediaLink.href = `product.html?id=${item.id}`;
  mediaLink.tabIndex = -1;
  mediaLink.setAttribute('aria-label', item.title);

  const image = document.createElement('img');
  image.className = 'cart-item__image';
  image.src = item.image;
  image.alt = item.alt || `${item.title} — фото товара`;
  image.width = 96;
  image.height = 72;
  image.loading = 'lazy';
  mediaLink.appendChild(image);

  // Название, бренд и цена за штуку.
  const info = document.createElement('div');
  info.className = 'cart-item__info';

  const title = document.createElement('h3');
  title.className = 'cart-item__title';

  const titleLink = document.createElement('a');
  titleLink.href = `product.html?id=${item.id}`;
  titleLink.textContent = item.title;
  title.appendChild(titleLink);

  const brand = document.createElement('p');
  brand.className = 'cart-item__brand';
  brand.textContent = item.brand;

  const price = document.createElement('p');
  price.className = 'cart-item__price';
  price.textContent = `${formatPrice(unitPrice)} за штуку`;

  info.appendChild(title);
  info.appendChild(brand);
  info.appendChild(price);

  // Количество: «−», значение, «+».
  const quantity = document.createElement('div');
  quantity.className = 'cart-item__qty';

  const decreaseButton = document.createElement('button');
  decreaseButton.className = 'cart-item__qty-button';
  decreaseButton.type = 'button';
  decreaseButton.textContent = '−';
  decreaseButton.dataset.action = 'decrease';
  decreaseButton.dataset.productId = item.id;
  decreaseButton.setAttribute('aria-label', `Уменьшить количество: ${item.title}`);

  const quantityValue = document.createElement('span');
  quantityValue.className = 'cart-item__qty-value';
  quantityValue.textContent = cartItem.qty;

  const increaseButton = document.createElement('button');
  increaseButton.className = 'cart-item__qty-button';
  increaseButton.type = 'button';
  increaseButton.textContent = '+';
  increaseButton.dataset.action = 'increase';
  increaseButton.dataset.productId = item.id;
  increaseButton.setAttribute('aria-label', `Увеличить количество: ${item.title}`);

  quantity.appendChild(decreaseButton);
  quantity.appendChild(quantityValue);
  quantity.appendChild(increaseButton);

  // Сумма по позиции.
  const sum = document.createElement('p');
  sum.className = 'cart-item__sum';
  sum.textContent = formatPrice(unitPrice * cartItem.qty);

  // Удаление позиции.
  const removeButton = document.createElement('button');
  removeButton.className = 'cart-item__remove';
  removeButton.type = 'button';
  removeButton.textContent = '×';
  removeButton.dataset.action = 'remove';
  removeButton.dataset.productId = item.id;
  removeButton.setAttribute('aria-label', 'Убрать из корзины');

  row.appendChild(mediaLink);
  row.appendChild(info);
  row.appendChild(quantity);
  row.appendChild(sum);
  row.appendChild(removeButton);

  return row;
}

// Перерисовываем список, итог, пустое состояние и счётчик в шапке.
function renderCartPage() {
  const list = document.getElementById('cart-list');

  if (!list) return;

  const empty = document.getElementById('cart-empty');
  const total = document.getElementById('cart-total');
  const totalValue = document.getElementById('cart-total-value');
  const items = getCart();

  list.innerHTML = '';

  items.forEach((cartItem) => {
    const row = renderCartItem(cartItem);

    if (row) list.appendChild(row);
  });

  const isEmpty = items.length === 0;

  if (empty) empty.hidden = !isEmpty;
  if (total) total.hidden = isEmpty;

  if (totalValue) {
    totalValue.textContent = formatPrice(getCartTotal());
  }

  updateCartCount();
}

// Обработчики кнопок «−», «+» и «×» в списке корзины.
function attachCartPage() {
  const list = document.getElementById('cart-list');

  if (!list) return;

  list.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest('[data-action]');

    if (!button) return;

    const productId = Number(button.dataset.productId);
    const action = button.dataset.action;

    if (!Number.isInteger(productId)) return;

    const items = getCart();
    const cartItem = items.find((item) => item.id === productId);

    if (!cartItem) return;

    if (action === 'increase') cartItem.qty += 1;
    if (action === 'decrease') cartItem.qty -= 1;
    if (action === 'remove') cartItem.qty = 0;

    saveCart(items.filter((item) => item.qty > 0));
    renderCartPage();
  });

  renderCartPage();
}

// ===============================
// Вкладки категорий
// ===============================
// Подсвечиваем нужную кнопку и перерисовываем сетку.
function setCategory(category) {
  currentCategory = category;

  const tabsGroup = document.querySelector('.catalog__tabs');

  if (tabsGroup) {
    tabsGroup.setAttribute('role', 'group');
    tabsGroup.setAttribute('aria-label', 'Категории товаров');
  }

  document.querySelectorAll('.catalog__tab').forEach((tab) => {
    const isActive = tab.dataset.tab === category;

    tab.classList.toggle('catalog__tab--active', isActive);

    // Выбранная категория отличается только цветом — сообщаем состояние явно.
    tab.setAttribute('aria-pressed', String(isActive));
    tab.setAttribute('aria-controls', 'catalog-grid');
  });

  renderCatalog();
}

// Категория из адреса вида catalog.html#catalog-gpu.
function getCategoryFromHash() {
  const match = window.location.hash.match(/^#catalog-([a-z]+)$/);

  if (!match || !categories[match[1]]) return null;

  return match[1];
}

function attachTabs() {
  const tabs = document.querySelectorAll('.catalog__tab');

  if (tabs.length === 0) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setCategory(tab.dataset.tab);
    });
  });

  // Если на страницу пришли по ссылке из блока категорий.
  window.addEventListener('hashchange', () => {
    const category = getCategoryFromHash();

    if (category) setCategory(category);
  });
}

// ===============================
// Поиск и сортировка
// ===============================
function attachToolbar() {
  const searchInput = document.getElementById('catalog-search');
  const sortSelect = document.getElementById('catalog-sort');

  if (searchInput) {
    searchInput.addEventListener('input', (event) => {
      currentSearch = event.target.value;
      renderCatalog();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', (event) => {
      currentSort = event.target.value;
      renderCatalog();
    });
  }
}

// ===============================
// Модальное окно
// ===============================
function attachModal() {
  const orderDialog = document.getElementById('order-dialog');

  if (!orderDialog) return;

  // У диалога должно быть имя — берём его из видимого заголовка.
  const dialogTitle = orderDialog.querySelector('.order-dialog__title');

  if (dialogTitle) {
    if (!dialogTitle.id) {
      dialogTitle.id = 'order-dialog-title';
    }

    orderDialog.setAttribute('aria-labelledby', dialogTitle.id);
  }

  const closeDialogButton = document.getElementById('close-order-dialog');

  if (closeDialogButton) {
    // На кнопке только символ «×», он не является понятным именем.
    closeDialogButton.setAttribute('aria-label', 'Закрыть окно');

    closeDialogButton.addEventListener('click', () => {
      orderDialog.close();
    });
  }
}

// ===============================
// Валидация формы
// ===============================

// Название поля для текстового сообщения об ошибке.
function getFieldTitle(field) {
  if (field.id) {
    const label = document.querySelector(`label[for="${field.id}"]`);

    if (label) return label.textContent.replace(/\s+/g, ' ').trim();
  }

  const wrapper = field.closest('label');

  if (wrapper) return wrapper.textContent.replace(/\s+/g, ' ').trim();

  return field.name || 'поле';
}

// Скрытая живая область: браузерные подсказки валидации
// озвучиваются не во всех скринридерах.
function getFormErrorRegion(form) {
  let region = form.querySelector('.order-form__errors');

  if (!region) {
    region = document.createElement('p');
    region.className = 'order-form__errors visually-hidden';
    region.setAttribute('role', 'alert');
    form.appendChild(region);
  }

  return region;
}

function attachForms() {
  const forms = document.querySelectorAll('.order-form');
  const successMessage = document.getElementById('success-message');

  forms.forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const errorRegion = getFormErrorRegion(form);
      const formElements = Array.from(form.elements);
      const invalidFields = [];

      // Сбрасываем предыдущие признаки ошибок.
      formElements.forEach((element) => {
        if (element.willValidate) {
          element.removeAttribute('aria-invalid');
        }
      });

      // Проверяем встроенные HTML-ограничения формы.
      if (!form.checkValidity()) {
        formElements.forEach((element) => {
          if (element.willValidate && !element.checkValidity()) {
            // aria-invalid ставится только на поле с реальной ошибкой.
            element.setAttribute('aria-invalid', 'true');
            invalidFields.push(getFieldTitle(element));
          }
        });

        errorRegion.textContent =
          `Проверьте правильность заполнения: ${invalidFields.join(', ')}.`;

        form.reportValidity();
        return;
      }

      errorRegion.textContent = '';

      // Показываем сообщение об успешной отправке.
      if (successMessage) {
        successMessage.hidden = false;

        setTimeout(() => {
          successMessage.hidden = true;
        }, 3000);
      }

      showToast('Заявка отправлена!');
      form.reset();

      // Оформление заказа из корзины: очищаем localStorage и показываем пустое состояние.
      if (form.dataset.checkout === 'cart') {
        saveCart([]);
        renderCartPage();
      }

      // Закрываем модальное окно, если форма находится в нём.
      const dialog = form.closest('dialog');

      if (dialog) {
        dialog.close();
      }
    });
  });
}

// ===============================
// Карточка товара на странице product.html
// ===============================

// Товар берём по параметру ?id=, иначе показываем первый из массива.
function getProductFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get('id'));
  const found = products.find((item) => item.id === id);

  return found || products[0];
}

// Подпись бейджа: «Хит», «Новинка» или скидка в процентах.
function getBadgeText(item) {
  if (item.badge === 'hit') return 'Хит';
  if (item.badge === 'new') return 'Новинка';
  if (item.badge === 'discount') return `-${item.discountPercent}%`;

  return '';
}

// Рейтинг в виде звёзд: ★★★★☆.
function getStarsText(rating) {
  const filled = Math.round(Number(rating)) || 0;
  const stars = Math.min(Math.max(filled, 0), 5);

  return '★'.repeat(stars) + '☆'.repeat(5 - stars);
}

// Правильная форма слова «отзыв» для числа.
function getReviewsWord(count) {
  const lastTwo = Math.abs(Number(count)) % 100;
  const lastOne = lastTwo % 10;

  if (lastTwo > 10 && lastTwo < 20) return 'отзывов';
  if (lastOne === 1) return 'отзыв';
  if (lastOne >= 2 && lastOne <= 4) return 'отзыва';

  return 'отзывов';
}

// Заполняем страницу товара данными из массива products.
function renderProductPage() {
  const page = document.getElementById('product-page');

  if (!page) return;

  const item = getProductFromUrl();
  const finalPrice = calculateFinalPrice(item.price, item.discountPercent);
  const isInStock = item.isAvailable === true;

  // Заголовок вкладки и хлебные крошки.
  document.title = `${item.title} — ByteShop`;

  const breadcrumb = document.getElementById('product-breadcrumb');

  if (breadcrumb) breadcrumb.textContent = item.title;

  // Бейдж на картинке.
  const badge = document.getElementById('product-badge');

  if (badge) {
    const badgeText = getBadgeText(item);

    if (item.badge === 'discount' && badgeText) {
      setLabelledValue(badge, 'Скидка ', badgeText);
    } else {
      badge.textContent = badgeText;
    }

    badge.hidden = badgeText === '';
  }

  // Картинка.
  const image = document.getElementById('product-image');

  if (image) {
    image.src = item.image;
    image.alt = item.alt || `${item.title} — фото товара`;
    image.width = 640;
    image.height = 480;
    image.srcset = `${item.image} 640w`;
    image.sizes = '(max-width: 767px) 100vw, 50vw';
  }

  // Основные данные.
  const brand = document.getElementById('product-brand');

  if (brand) brand.textContent = item.brand;

  const title = document.getElementById('product-title');

  if (title) title.textContent = item.title;

  // Рейтинг: звёзды decorative, число остаётся текстом.
  const stars = document.getElementById('product-stars');

  if (stars) {
    stars.textContent = getStarsText(item.rating);
    stars.setAttribute('aria-hidden', 'true');
  }

  const rating = document.getElementById('product-rating');

  if (rating) {
    rating.textContent = Number(item.rating).toFixed(1);
    rating.appendChild(createScreenReaderText(' из 5'));
  }

  const reviewCount = document.getElementById('product-review-count');

  if (reviewCount) {
    reviewCount.textContent =
      `${item.reviewCount} ${getReviewsWord(item.reviewCount)}`;
  }

  // Цена, старая цена и скидка.
  const price = document.getElementById('product-price');

  if (price) setLabelledValue(price, 'Цена: ', formatPrice(finalPrice));

  const oldPrice = document.getElementById('product-old-price');

  if (oldPrice) {
    const hasOldPrice = item.oldPrice && item.oldPrice > 0;

    if (hasOldPrice) {
      setLabelledValue(oldPrice, 'Старая цена: ', formatPrice(item.oldPrice));
    } else {
      oldPrice.textContent = '';
    }

    oldPrice.hidden = !hasOldPrice;
  }

  const discount = document.getElementById('product-discount');

  if (discount) {
    const hasDiscount = item.discountPercent > 0;

    if (hasDiscount) {
      setLabelledValue(discount, 'Скидка ', `-${item.discountPercent}%`);
    } else {
      discount.textContent = '';
    }

    discount.hidden = !hasDiscount;
  }

  // Наличие.
  const availability = document.getElementById('product-availability');

  if (availability) {
    availability.textContent = getProductStatus(item);
    availability.classList.toggle('product-page__availability--out', !isInStock);
  }

  // Короткое описание и блок «Описание».
  const descriptionTexts = item.description || [];
  const text = document.getElementById('product-text');

  if (text) text.textContent = descriptionTexts[0] || '';

  const description = document.getElementById('product-description');

  if (description) {
    description.innerHTML = '';

    descriptionTexts.forEach((paragraph) => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      description.appendChild(p);
    });
  }

  // Кнопка «В корзину».
  const cartButton = document.getElementById('product-cart');

  if (cartButton) {
    cartButton.dataset.product = item.title;
    cartButton.dataset.productId = item.id;
    cartButton.setAttribute('aria-label', `Добавить ${item.title} в корзину`);
    cartButton.disabled = !isInStock;
    cartButton.textContent = isInStock ? 'В корзину' : 'Нет в наличии';
  }

  // Кнопка «В избранное».
  const favoriteButton = document.getElementById('product-fav');

  if (favoriteButton) {
    favoriteButton.dataset.productId = item.id;
    setProductFavoriteState(favoriteButton, isFavorite(item.id));
  }

  // Таблица характеристик.
  const specsBody = document.getElementById('product-specs-body');

  if (specsBody) {
    specsBody.innerHTML = '';

    const rows = [
      ['Категория', categories[item.category]],
      ...(item.details || []),
      ['Гарантия', '36 месяцев'],
      ['Наличие', getProductStatus(item)]
    ];

    rows.forEach(([name, value]) => {
      const tr = document.createElement('tr');

      const th = document.createElement('th');
      th.scope = 'row';
      th.textContent = name;

      const td = document.createElement('td');
      td.textContent = value;

      tr.appendChild(th);
      tr.appendChild(td);
      specsBody.appendChild(tr);
    });
  }

  const caption = document.getElementById('product-specs-caption');

  if (caption) caption.textContent = `Характеристики: ${item.title}`;

  // Отзывы текущего товара.
  renderReviews(item);
}

// Отзывы товара: три карточки из массива reviews в js/data.js.
function renderReviews(item) {
  const grid = document.getElementById('reviews-grid');

  if (!grid) return;

  grid.innerHTML = '';

  const reviews = item.reviews || [];

  reviews.forEach((review) => {
    const card = document.createElement('article');
    card.className = 'review-card';

    const author = document.createElement('p');
    author.className = 'review-card__author';
    author.textContent = review.author;

    // Звёзды декоративные: рядом идёт текстовая оценка для скринридера.
    const stars = document.createElement('span');
    stars.className = 'review-card__stars';
    stars.textContent = getStarsText(review.rating);
    stars.setAttribute('aria-hidden', 'true');

    const score = createScreenReaderText(`Оценка: ${review.rating} из 5`);

    const date = document.createElement('p');
    date.className = 'review-card__date';
    date.textContent = review.date;

    const text = document.createElement('p');
    text.className = 'review-card__text';
    text.textContent = review.text;

    card.appendChild(author);
    card.appendChild(stars);
    card.appendChild(score);
    card.appendChild(date);
    card.appendChild(text);

    grid.appendChild(card);
  });
}

// ===============================
// Избранное
// ===============================
const FAVORITES_STORAGE_KEY = 'byteshop-favorites';

// Читаем список id избранных товаров.
function getFavorites() {
  try {
    const parsedIds = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY));

    if (!Array.isArray(parsedIds)) return [];

    return parsedIds
      .map((id) => Number(id))
      .filter((id) => Number.isInteger(id));
  } catch (error) {
    return [];
  }
}

// Сохраняем список избранных id.
function saveFavorites(ids) {
  localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
}

// Есть ли товар в избранном.
function isFavorite(id) {
  return getFavorites().includes(Number(id));
}

// Добавляем товар в избранное или убираем его оттуда.
function toggleFavorite(id) {
  const productId = Number(id);

  if (!Number.isInteger(productId)) return;

  const ids = getFavorites();
  const index = ids.indexOf(productId);

  if (index === -1) {
    ids.push(productId);
  } else {
    ids.splice(index, 1);
  }

  saveFavorites(ids);
}

// Счётчик избранного в шапке.
function updateFavCount() {
  const count = getFavorites().length;

  document.querySelectorAll('[data-fav-count]').forEach((el) => {
    el.textContent = count;
  });
}

// Состояние сердечка на карточке товара.
// Иконка сердца: контур для обычного состояния, заливка для избранного.
function createHeartIcon(filled) {
  const svgNamespace = 'http://www.w3.org/2000/svg';

  const svg = document.createElementNS(svgNamespace, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('width', '22');
  svg.setAttribute('height', '22');
  svg.setAttribute('fill', filled ? 'currentColor' : 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.8');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');

  const path = document.createElementNS(svgNamespace, 'path');
  path.setAttribute('d', 'M19.5 12.57 12 20l-7.5-7.43a5 5 0 1 1 7.5-6.57 5 5 0 1 1 7.5 6.57Z');

  svg.appendChild(path);

  return svg;
}

function setFavoriteButtonState(button, active) {
  button.classList.toggle('product-card__fav--active', active);
  button.textContent = '';
  button.appendChild(createHeartIcon(active));
  button.setAttribute('aria-pressed', String(active));
  button.setAttribute('aria-label', active ? 'Убрать из избранного' : 'Добавить в избранное');
}

// Состояние кнопки на странице товара.
function setProductFavoriteState(button, active) {
  button.textContent = active ? 'В избранном ✓' : 'В избранное';
}

// Обновляем сердечки без полной перерисовки страницы.
function syncFavoriteUI(productId) {
  const active = isFavorite(productId);

  document.querySelectorAll('.product-card__fav').forEach((button) => {
    if (Number(button.dataset.productId) === productId) {
      setFavoriteButtonState(button, active);
    }
  });

  const pageButton = document.getElementById('product-fav');

  if (pageButton && Number(pageButton.dataset.productId) === productId) {
    setProductFavoriteState(pageButton, active);
  }

  updateFavCount();

  // На странице избранного убираем карточку, которую исключили из списка.
  const grid = document.getElementById('favorites-grid');

  if (grid && !active) {
    const card = grid
      .querySelector(`.product-card__fav[data-product-id="${productId}"]`)
      ?.closest('.product-card');

    if (card) card.remove();

    const empty = document.getElementById('favorites-empty');
    if (empty) empty.hidden = grid.children.length > 0;
  }
}

// Страница favorites.html: карточки по id из localStorage.
function renderFavoritesPage() {
  const grid = document.getElementById('favorites-grid');

  if (!grid) return;

  const empty = document.getElementById('favorites-empty');

  grid.textContent = '';

  getFavorites().forEach((id) => {
    const item = products.find((productItem) => productItem.id === id);

    if (item) grid.appendChild(renderProductCard(item));
  });

  if (empty) empty.hidden = grid.children.length > 0;

  updateFavCount();
}

// Клик по сердечку на карточке и по кнопке на странице товара.
function attachFavorites() {
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;

    const button = event.target.closest('.product-card__fav, #product-fav');

    if (!button) return;

    const productId = Number(button.dataset.productId);

    if (!Number.isInteger(productId)) return;

    toggleFavorite(productId);
    syncFavoriteUI(productId);
  });
}

// ===============================
// Чат с менеджером
// ===============================
const CHAT_STORAGE_KEY = 'byteshop-chat';

const chatGreeting =
  'Здравствуйте! Я менеджер ByteShop. Готов помочь с выбором товара или сборкой ПК — расскажите, что вы ищете.';

const chatReply =
  'Ваше сообщение принято и поставлено в очередь. Менеджер ответит в ближайшее время.';

// Читаем историю чата: массив объектов { from, text }.
function getChatHistory() {
  try {
    const parsedHistory = JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY));

    if (!Array.isArray(parsedHistory)) return [];

    return parsedHistory
      .filter((message) => {
        const isKnownAuthor = message && (message.from === 'user' || message.from === 'manager');

        return isKnownAuthor && typeof message.text === 'string';
      })
      .map((message) => ({ from: message.from, text: message.text }));
  } catch (error) {
    return [];
  }
}

// Сохраняем историю чата.
function saveChatHistory(messages) {
  localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages));
}

// Одно сообщение: справа от пользователя, слева от менеджера.
function createChatMessage(message) {
  const item = document.createElement('p');
  const author = message.from === 'user' ? 'user' : 'manager';

  item.className = `chat-message chat-message--${author}`;
  item.textContent = message.text;

  return item;
}

// Перерисовываем все сообщения и прокручиваем к последнему.
function renderChatMessages(messages) {
  const box = document.getElementById('chat-messages');

  if (!box) return;

  box.textContent = '';

  messages.forEach((message) => {
    box.appendChild(createChatMessage(message));
  });

  box.scrollTop = box.scrollHeight;
}

// Добавляем сообщение в историю и на экран.
function addChatMessage(from, text) {
  const messages = getChatHistory();

  messages.push({ from, text });
  saveChatHistory(messages);
  renderChatMessages(messages);
}

// Строим панель чата и добавляем её в body.
function buildChatPanel() {
  if (document.getElementById('chat-panel')) return;

  const panel = document.createElement('div');
  panel.className = 'chat-panel';
  panel.id = 'chat-panel';
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Чат с менеджером');
  panel.hidden = true;

  // Шапка: название, индикатор «онлайн», кнопка закрытия.
  const header = document.createElement('div');
  header.className = 'chat-panel__header';

  const info = document.createElement('div');
  info.className = 'chat-panel__info';

  const title = document.createElement('p');
  title.className = 'chat-panel__title';
  title.textContent = 'Чат с менеджером';

  const status = document.createElement('p');
  status.className = 'chat-panel__status';
  status.textContent = 'онлайн';

  info.appendChild(title);
  info.appendChild(status);

  const closeButton = document.createElement('button');
  closeButton.className = 'chat-panel__close';
  closeButton.type = 'button';
  closeButton.setAttribute('aria-label', 'Закрыть чат');
  closeButton.textContent = '×';

  header.appendChild(info);
  header.appendChild(closeButton);

  // Лента сообщений.
  const messages = document.createElement('div');
  messages.className = 'chat-messages';
  messages.id = 'chat-messages';
  messages.setAttribute('aria-live', 'polite');

  // Форма ввода.
  const form = document.createElement('form');
  form.className = 'chat-form';

  const label = document.createElement('label');
  label.className = 'visually-hidden';
  label.htmlFor = 'chat-message';
  label.textContent = 'Ваше сообщение';

  const input = document.createElement('input');
  input.className = 'chat-form__input';
  input.id = 'chat-message';
  input.name = 'message';
  input.type = 'text';
  input.autocomplete = 'off';

  const submitButton = document.createElement('button');
  submitButton.className = 'chat-form__submit';
  submitButton.type = 'submit';
  submitButton.textContent = 'Отправить';

  form.appendChild(label);
  form.appendChild(input);
  form.appendChild(submitButton);

  panel.appendChild(header);
  panel.appendChild(messages);
  panel.appendChild(form);

  document.body.appendChild(panel);
}

// Открываем панель: приветствие при пустой истории, фокус в поле.
function openChatPanel() {
  const panel = document.getElementById('chat-panel');

  if (!panel) return;

  let messages = getChatHistory();

  if (messages.length === 0) {
    messages = [{ from: 'manager', text: chatGreeting }];
    saveChatHistory(messages);
  }

  renderChatMessages(messages);
  panel.hidden = false;

  const input = panel.querySelector('.chat-form__input');

  if (input) input.focus();
}

// Закрываем панель и возвращаем фокус на кнопку чата.
function closeChatPanel() {
  const panel = document.getElementById('chat-panel');

  if (!panel) return;

  panel.hidden = true;

  const trigger = document.querySelector('.chat-button');

  if (trigger) trigger.focus();
}

// Обработчики открытия, закрытия и отправки сообщений.
function attachChat() {
  const trigger = document.querySelector('.chat-button');

  if (!trigger) return;

  buildChatPanel();

  const panel = document.getElementById('chat-panel');
  const closeButton = panel.querySelector('.chat-panel__close');
  const form = panel.querySelector('.chat-form');
  const input = panel.querySelector('.chat-form__input');

  trigger.addEventListener('click', () => {
    if (panel.hidden) {
      openChatPanel();
    } else {
      closeChatPanel();
    }
  });

  closeButton.addEventListener('click', closeChatPanel);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) closeChatPanel();
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const text = input.value.trim();

    if (text === '') return;

    input.value = '';
    addChatMessage('user', text);

    // Универсальный ответ менеджера через 800 мс.
    setTimeout(() => {
      addChatMessage('manager', chatReply);
    }, 800);
  });
}

// ===============================
// Подборки товаров на страницах
// ===============================

// «Хиты продаж» на главной странице.
const featuredProductIds = [4, 1, 9, 11];

// «Похожие товары» на странице товара — одинаковые для всех товаров.
const similarProductIds = [5, 1, 9];

// Рисуем карточки по списку id в указанную сетку.
function renderProductList(gridId, ids) {
  const grid = document.getElementById(gridId);

  if (!grid) return;

  grid.innerHTML = '';

  ids.forEach((id) => {
    const item = products.find((productItem) => productItem.id === id);

    if (item) grid.appendChild(renderProductCard(item));
  });
}

// ===============================
// Анимация цифр в блоке показателей
// ===============================
function animateStats() {
  const counters = document.querySelectorAll('[data-count-to]');

  if (counters.length === 0) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duration = 900;

  // Формат как в разметке: пробел между тысячами, затем единица измерения.
  const formatValue = (value, suffix) => {
    const formatted = Math.round(value).toLocaleString('ru-RU').replace(/\u00A0/g, ' ');

    return `${formatted}${suffix}`;
  };

  counters.forEach((counter) => {
    const target = Number(counter.dataset.countTo);
    const suffix = counter.dataset.countSuffix || '';

    if (!Number.isFinite(target)) return;

    // При системной настройке «меньше движения» показываем итог сразу.
    if (prefersReducedMotion) {
      counter.textContent = formatValue(target, suffix);
      return;
    }

    // До старта держим 0, чтобы итоговое число не мигало перед анимацией.
    counter.textContent = formatValue(0, suffix);

    const startCounting = () => {
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        // Быстро на старте и плавнее к концу.
        const eased = 1 - (1 - progress) ** 3;

        counter.textContent = formatValue(target * eased, suffix);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          counter.textContent = formatValue(target, suffix);
        }
      };

      requestAnimationFrame(step);
    };

    // Стартуем, когда цифры появились на экране.
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          currentObserver.disconnect();
          startCounting();
        });
      }, { threshold: 0.4 });

      observer.observe(counter);
    } else {
      startCounting();
    }
  });
}

// ===============================
// Инициализация
// ===============================
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM загружен, инициализация ByteShop');

  markDecorativeElements();
  describeReviewStars();
  improveNavigation();
  initStatusRegions();
  animateStats();

  renderProductPage();
  renderProductList('featured-grid', featuredProductIds);
  renderProductList('similar-grid', similarProductIds);
  setCategory(getCategoryFromHash() || 'all');
  attachTabs();
  attachToolbar();
  attachCartButtons();
  attachModal();
  attachForms();
  attachCartPage();
  attachFavorites();
  renderFavoritesPage();
  attachChat();
  updateCartCount();
  updateFavCount();
});