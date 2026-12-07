'use client';

import { useCart } from './CartProvider';

export default function AddButton({ product }) {
  const { add } = useCart();
  return (
    <button className="btn btn-dark btn-sm mt-auto" disabled={product.stock <= 0} onClick={() => add(product)}>
      {product.stock > 0 ? 'Agregar' : 'Agotado'}
    </button>
  );
}
