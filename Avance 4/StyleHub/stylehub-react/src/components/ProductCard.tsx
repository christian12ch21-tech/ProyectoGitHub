import { useState } from 'react';
import { SIZES, type Product } from '../types';
import { finalPrice, money } from '../utils';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }: { product: Product }) {
  const [size, setSize] = useState<string>('M');
  const { add } = useCart();
  const { has, toggle } = useWishlist();
  const liked = has(product.id);
  const soldOut = product.stock <= 0;

  return (
    <div className="card h-100 product-card">
      <div className="product-visual">
        {product.discount > 0 && <span className="badge text-bg-danger discount-badge">-{product.discount}%</span>}
        <button
          className="wish-btn"
          onClick={() => toggle(product.id, product.name)}
          aria-label="Favorito"
          title="Agregar a favoritos"
        >
          {liked ? '❤️' : '🤍'}
        </button>
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
        ) : (
          <span className="fallback-emoji">{product.emoji}</span>
        )}
      </div>
      <div className="card-body d-flex flex-column">
        <small className="category-label">{product.category}</small>
        <h6 className="card-title"><Link className="product-title-link" to={`/producto/${product.id}`}>{product.name}</Link></h6>
        <div className="mb-2">
          <span className="price-current">{money(finalPrice(product))}</span>
          {product.discount > 0 && <small className="text-decoration-line-through text-body-secondary ms-2">{money(product.price)}</small>}
        </div>
        <small className={soldOut ? 'text-danger' : 'text-body-secondary'}>{soldOut ? 'Agotado' : `Stock: ${product.stock}`}</small>
        <div className="mt-auto pt-2 d-flex gap-2">
          <select
            className="form-select form-select-sm w-auto"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            aria-label="Talla"
          >
            {SIZES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <Link className="btn btn-outline-secondary btn-sm" to={`/producto/${product.id}`}>Ver</Link>
          <button className="btn btn-dark btn-sm flex-grow-1" disabled={soldOut} onClick={() => add(product, size)}>Agregar</button>
        </div>
      </div>
    </div>
  );
}
