'use client';

import Link from 'next/link';
import { useCart } from './CartProvider';

export default function Navbar() {
  const { count } = useCart();
  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" href="/">✦ StyleHub · Next</Link>
        <Link className="btn btn-light btn-sm" href="/carrito">🛒 Carrito ({count})</Link>
      </div>
    </nav>
  );
}
