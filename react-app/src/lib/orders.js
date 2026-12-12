// История оформленных заказов хранится в localStorage.
const ORDERS_KEY = 'byteshop-orders';

export function getOrders() {
  try {
    const parsed = JSON.parse(localStorage.getItem(ORDERS_KEY));

    if (!Array.isArray(parsed)) return [];

    return parsed;
  } catch (error) {
    return [];
  }
}

export function addOrder(order) {
  const orders = getOrders();
  const next = [order, ...orders];

  localStorage.setItem(ORDERS_KEY, JSON.stringify(next));

  return next;
}

export function createOrderNumber() {
  return `BS-${Date.now().toString().slice(-6)}`;
}
