import { useMemo, useState } from 'react';

import { categories, products } from '../data/products.js';
import ProductCard from './ProductCard.jsx';

const tabItems = [{ key: 'all', label: 'Все' }, ...Object.entries(categories).map(([key, label]) => ({ key, label }))];

function readParams() {
  const params = new URLSearchParams(window.location.search);

  return {
    category: params.get('category') || 'all',
    query: params.get('q') || '',
    sort: params.get('sort') || 'default',
  };
}

export default function CatalogBlock() {
  const [filters, setFilters] = useState(readParams);

  const update = (patch) => {
    const next = { ...filters, ...patch };
    setFilters(next);

    const params = new URLSearchParams();
    if (next.category !== 'all') params.set('category', next.category);
    if (next.query) params.set('q', next.query);
    if (next.sort !== 'default') params.set('sort', next.sort);

    const search = params.toString();
    window.history.replaceState(null, '', search ? `?${search}` : window.location.pathname);
  };

  const visible = useMemo(() => {
    let list = products.slice();

    if (filters.category !== 'all') list = list.filter((item) => item.category === filters.category);
    if (filters.query.trim()) {
      const query = filters.query.trim().toLowerCase();
      list = list.filter((item) => item.title.toLowerCase().includes(query));
    }

    if (filters.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (filters.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (filters.sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));

    return list;
  }, [filters]);

  return (
    <>
      <h2 className="visually-hidden">Список категорий и товаров</h2>

      <div className="catalog__tabs" role="group" aria-label="Категории товаров">
        {tabItems.map((tab) => {
          const active = tab.key === filters.category;

          return (
            <button
              className={active ? 'catalog__tab catalog__tab--active' : 'catalog__tab'}
              type="button"
              key={tab.key}
              aria-controls="catalog-grid"
              aria-pressed={active}
              onClick={() => update({ category: tab.key })}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="catalog-toolbar">
        <div className="catalog-toolbar__search">
          <label className="visually-hidden" htmlFor="catalog-search">Поиск по названию</label>
          <input
            className="catalog-toolbar__input"
            id="catalog-search"
            type="search"
            placeholder="Поиск по названию"
            value={filters.query}
            onChange={(event) => update({ query: event.target.value })}
          />
        </div>

        <div className="catalog-toolbar__sort">
          <label className="visually-hidden" htmlFor="catalog-sort">Сортировка</label>
          <select
            className="catalog-toolbar__select"
            id="catalog-sort"
            value={filters.sort}
            onChange={(event) => update({ sort: event.target.value })}
          >
            <option value="default">По популярности</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
            <option value="name">По названию</option>
          </select>
        </div>
      </div>

      <div className="products-grid" id="catalog-grid">
        {visible.map((product) => <ProductCard product={product} key={product.id} />)}
      </div>

      <p className="catalog__empty" id="catalog-empty" role="status" hidden={visible.length > 0}>
        Ничего не найдено.
      </p>
    </>
  );
}
