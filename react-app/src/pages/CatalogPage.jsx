import { useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

import ProductCard from '../components/ProductCard.jsx';
import { categories, products } from '../data/products.js';

const tabItems = [
  { key: 'all', label: 'Все' },
  ...Object.entries(categories).map(([key, label]) => ({ key, label })),
];

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    document.title = 'Каталог — ByteShop';
  }, []);

  const category = searchParams.get('category') || 'all';
  const query = searchParams.get('q') || '';
  const sort = searchParams.get('sort') || 'default';

  const updateParam = (key, value) => {
    const next = new URLSearchParams(searchParams);

    if (!value || (key === 'category' && value === 'all')) {
      next.delete(key);
    } else {
      next.set(key, value);
    }

    setSearchParams(next, { replace: true });
  };

  const visibleProducts = useMemo(() => {
    let list = products.slice();

    if (category !== 'all') {
      list = list.filter((item) => item.category === category);
    }

    if (query.trim() !== '') {
      const normalized = query.trim().toLowerCase();
      list = list.filter((item) => item.title.toLowerCase().includes(normalized));
    }

    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sort === 'name') list.sort((a, b) => a.title.localeCompare(b.title));

    return list;
  }, [category, query, sort]);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link>
        <span className="breadcrumbs__current">Каталог</span>
      </nav>

      <section className="page-head">
        <h1>Каталог комплектующих</h1>
        <p>Выберите категорию, найдите нужный товар и соберите систему под свои задачи.</p>
      </section>

      <section className="catalog" aria-labelledby="catalog-title">
        <h2 className="visually-hidden" id="catalog-title">Список категорий и товаров</h2>

        <div className="catalog__tabs" role="group" aria-label="Категории товаров">
          {tabItems.map((tab) => {
            const isActive = tab.key === category;

            return (
              <button
                className={isActive ? 'catalog__tab catalog__tab--active' : 'catalog__tab'}
                type="button"
                key={tab.key}
                aria-controls="catalog-grid"
                aria-pressed={isActive}
                onClick={() => updateParam('category', tab.key)}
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
              value={query}
              onChange={(event) => updateParam('q', event.target.value)}
            />
          </div>

          <div className="catalog-toolbar__sort">
            <label className="visually-hidden" htmlFor="catalog-sort">Сортировка</label>
            <select
              className="catalog-toolbar__select"
              id="catalog-sort"
              value={sort}
              onChange={(event) => updateParam('sort', event.target.value)}
            >
              <option value="default">По популярности</option>
              <option value="price-asc">Сначала дешевле</option>
              <option value="price-desc">Сначала дороже</option>
              <option value="name">По названию</option>
            </select>
          </div>
        </div>

        <div className="products-grid" id="catalog-grid">
          {visibleProducts.map((product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </div>

        <p className="catalog__empty" id="catalog-empty" role="status" hidden={visibleProducts.length > 0}>
          Ничего не найдено.
        </p>
      </section>
    </>
  );
}
