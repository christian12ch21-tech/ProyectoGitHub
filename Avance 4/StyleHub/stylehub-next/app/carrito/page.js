'use client';

import { useCart } from '@/components/CartProvider';
import { money } from '@/lib/api';

export default function CartPage() {
  const { items, total, remove } = useCart();

  return (
    <>
      <h1>Carrito</h1>
      {items.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <>
          <ul className="list-group mb-3">
            {items.map((i) => (
              <li key={i.id} className="list-group-item d-flex justify-content-between">
                <span>{i.name} × {i.quantity}</span>
                <span>
                  {money(i.price * i.quantity)}
                  <button className="btn btn-sm btn-outline-danger ms-2" onClick={() => remove(i.id)}>Quitar</button>
                </span>
              </li>
            ))}
          </ul>
          <p className="fs-4">Total: {money(total)}</p>
        </>
      )}
    </>
  );
}
