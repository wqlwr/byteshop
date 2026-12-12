// Мок профиля для личного кабинета.
export const profile = {
  name: 'Покупатель',
  email: 'user@example.com',
  initial: 'П',
  phone: '+7 (900) 123-45-67',
  status: 'Постоянный клиент',
  bonuses: '1 250',
};

// История заявок из старой версии сайта — показывается вместе с оформленными заказами.
export const mockOrders = [
  {
    id: '1042',
    title: 'Сборка ПК для игр · RTX 5070 Ti',
    createdAt: '2026-11-12T10:00:00.000Z',
    status: 'work',
  },
  {
    id: '1038',
    title: 'Апгрейд: Ryzen 7 9800X3D + память DDR5',
    createdAt: '2026-11-03T10:00:00.000Z',
    status: 'done',
  },
  {
    id: '1021',
    title: 'NVMe SSD 2 TB Samsung 990 PRO',
    createdAt: '2026-10-21T10:00:00.000Z',
    status: 'done',
  },
];

export const statusLabels = {
  work: 'В работе',
  done: 'Выполнена',
  new: 'Оформлен',
};
