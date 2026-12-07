const API_URL = 'http://localhost:3001';

// cache: 'no-store' -> se pide en cada visita (stock siempre actualizado)
export async function getProducts() {
  const res = await fetch(`${API_URL}/products`, { cache: 'no-store' });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

export async function getProduct(id) {
  const res = await fetch(`${API_URL}/products/${encodeURIComponent(id)}`, { cache: 'no-store' });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

export const finalPrice = (p) => Math.round(p.price * (1 - p.discount / 100) * 100) / 100;
export const money = (n) => `S/ ${n.toFixed(2)}`;
