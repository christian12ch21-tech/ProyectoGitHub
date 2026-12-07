// Server Component: los datos se piden en el servidor (SSR)
import Catalog from '@/components/Catalog';
import { getProducts } from '@/lib/api';

export default async function HomePage() {
  const products = await getProducts();
  return <Catalog products={products} />;
}
