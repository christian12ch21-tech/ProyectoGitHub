// Ruta dinámica: la carpeta [id] define el parámetro
import { notFound } from 'next/navigation';
import AddButton from '@/components/AddButton';
import { finalPrice, getProduct, money } from '@/lib/api';

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  return (
    <div className="row g-4">
      <div className="col-md-5">
        <img src={product.imageUrl} alt={product.name} className="img-fluid rounded" />
      </div>
      <div className="col-md-7">
        <h1>{product.name}</h1>
        <p className="fs-4">{money(finalPrice(product))}</p>
        <p>Categoría: {product.category} · Stock: {product.stock}</p>
        <AddButton product={product} />
      </div>
    </div>
  );
}
