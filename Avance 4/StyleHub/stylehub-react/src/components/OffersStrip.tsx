import { use } from 'react';
import type { Product } from '../types';
import { finalPrice, money } from '../utils';

// RESOURCE HOOK: use(promesa) suspende el componente hasta que llegan los datos
export default function OffersStrip({ resource }: { resource: Promise<Product[]> }) {
  const offers = use(resource).slice(0, 6);

  if (offers.length === 0) return null;

  return (
    <section className="offer-strip">
      <h5 className="mb-3">Selección especial · Ofertas de la semana</h5>
      <div className="d-flex flex-wrap gap-2">
        {offers.map((p) => (
          <span key={p.id} className="offer-chip">{p.name} <b>{money(finalPrice(p))}</b> <span className="text-danger">-{p.discount}%</span></span>
        ))}
      </div>
    </section>
  );
}
