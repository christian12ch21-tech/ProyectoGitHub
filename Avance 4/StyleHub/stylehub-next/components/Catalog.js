'use client';

// Client Component: necesita estado para el buscador y los filtros
import Link from 'next/link';
import { useState } from 'react';
import { finalPrice, money } from '@/lib/api';
import AddButton from './AddButton';

export default function Catalog({ products }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todas');
  const categories = ['Todas', ...new Set(products.map((p) => p.category))];
  const filtered = products.filter(
    (p) =>
      (category === 'Todas' || p.category === category) &&
      p.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  return (
    <>
      <div className="row g-2 mb-3">
        <div className="col-8">
          <input className="form-control" placeholder="Buscar producto..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="col-4">
          <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      {filtered.length === 0 && <p>No hay productos con ese filtro.</p>}
      <div className="row row-cols-2 row-cols-md-4 g-3">
        {filtered.map((p) => (
          <div key={p.id} className="col">
            <div className="card h-100">
              <img src={p.imageUrl} alt={p.name} className="card-img-top" style={{ height: 220, objectFit: 'cover' }} />
              <div className="card-body d-flex flex-column">
                <small className="text-secondary">{p.category}</small>
                <Link href={`/producto/${p.id}`} className="fw-bold text-body">{p.name}</Link>
                <p className="my-2">
                  {money(finalPrice(p))} {p.discount > 0 && <span className="badge text-bg-danger">-{p.discount}%</span>}
                </p>
                <AddButton product={p} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
