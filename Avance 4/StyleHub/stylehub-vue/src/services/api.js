const API_URL = 'http://localhost:3001';

async function get(path) {
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

export const getProducts = () => get('/products');
export const getProduct = (id) => get(`/products/${id}`);

export const finalPrice = (p) => Math.round(p.price * (1 - p.discount / 100) * 100) / 100;
export const money = (n) => `S/ ${n.toFixed(2)}`;
