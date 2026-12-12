import { products } from '../data/products.js';
import ProductCard from './ProductCard.jsx';

const hitsIds = [4, 1, 9, 11];

export default function HitsBlock() {
  const hits = hitsIds.map((id) => products.find((product) => product.id === id)).filter(Boolean);

  return (
    <div className="products-grid" id="featured-grid">
      {hits.map((product) => <ProductCard product={product} key={product.id} />)}
    </div>
  );
}
