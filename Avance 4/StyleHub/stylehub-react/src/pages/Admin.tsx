import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CATEGORIES, type Order, type Product, type ProductReview } from '../types';
import { useProducts } from '../hooks/useProducts';
import { useToast } from '../context/ToastContext';
import { createProduct, editProduct, removeProduct } from '../services/adminService';
import { getAllOrders, updateOrderStatus } from '../services/orderService';
import { getAllReviews } from '../services/reviewService';
import { http } from '../services/http';
import { resetOffersResource } from '../services/productService';
import { errorMessage } from '../services/http';
import { finalPrice, money } from '../utils';
import OrderCard from '../components/OrderCard';

const productSchema = z.object({
  name: z.string().trim().min(3, 'Mínimo 3 caracteres'),
  category: z.enum(CATEGORIES, { error: 'Selecciona una categoría' }),
  emoji: z.string().trim().min(1, 'Ingresa un emoji'),
  imageUrl: z.union([z.string().url('Ingresa una URL válida'), z.literal('')]).optional(),
  price: z.number({ error: 'Ingresa un precio' }).positive('Debe ser mayor a 0'),
  discount: z.number({ error: 'Ingresa un descuento' }).int('Debe ser entero').min(0, 'Mínimo 0').max(90, 'Máximo 90'),
  stock: z.number({ error: 'Ingresa el stock' }).int('Debe ser entero').min(0, 'No puede ser negativo'),
});
type ProductFormData = z.infer<typeof productSchema>;

const EMPTY_FORM = {
  name: '',
  category: '' as ProductFormData['category'],
  emoji: '👕',
  imageUrl: '',
  price: 0,
  discount: 0,
  stock: 30,
};

export default function Admin() {
  const [tab, setTab] = useState<'productos' | 'pedidos' | 'inventario' | 'clientes' | 'reseñas' | 'reportes'>('productos');
  const { products, loading, error, reload } = useProducts();
  const { showToast } = useToast();
  const [editing, setEditing] = useState<Product | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [customers, setCustomers] = useState<{id:number;name:string;email:string;role:string}[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({ resolver: zodResolver(productSchema), defaultValues: EMPTY_FORM });

  useEffect(() => {
    if (tab === 'pedidos' || tab === 'reportes') getAllOrders().then(setOrders).catch((e: unknown) => showToast(errorMessage(e), 'danger'));
    if (tab === 'reseñas') getAllReviews().then(setReviews).catch((e: unknown) => showToast(errorMessage(e), 'danger'));
    if (tab === 'clientes') http.get('/users').then((r) => setCustomers(r.data)).catch((e: unknown) => showToast(errorMessage(e), 'danger'));
  }, [tab, showToast]);

  const startEdit = (p: Product) => {
    setEditing(p);
    reset({ name: p.name, category: p.category as ProductFormData['category'], emoji: p.emoji, imageUrl: p.imageUrl ?? '', price: p.price, discount: p.discount, stock: p.stock });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const imagePreview = watch('imageUrl');
  const changeStatus = async (order: Order, status: Order['status']) => { if (!order.id || !status) return; try { await updateOrderStatus(order.id, status); setOrders((current) => current.map((o) => o.id === order.id ? { ...o, status, updatedAt: new Date().toISOString() } : o)); showToast('Estado del pedido actualizado', 'success'); } catch (e) { showToast(errorMessage(e), 'danger'); } };

  const cancelEdit = () => {
    setEditing(null);
    reset(EMPTY_FORM);
  };

  const onSubmit = async (data: ProductFormData) => {
    try {
      if (editing) {
        await editProduct(editing.id, data);
        showToast('Producto actualizado', 'success');
      } else {
        await createProduct(data);
        showToast('Producto creado', 'success');
      }
      resetOffersResource();
      cancelEdit();
      await reload();
    } catch (e) {
      showToast(errorMessage(e), 'danger');
    }
  };

  const onDelete = async (p: Product) => {
    if (!window.confirm(`¿Eliminar "${p.name}"?`)) return;
    try {
      await removeProduct(p.id);
      showToast('Producto eliminado', 'info');
      resetOffersResource();
      await reload();
    } catch (e) {
      showToast(errorMessage(e), 'danger');
    }
  };

  return (
    <>
      <div className="admin-header"><div><div className="section-kicker">Gestión de tienda</div><h1 className="admin-title mb-1">Panel de administración</h1><p className="text-body-secondary mb-0">Administra productos, inventario, clientes, reseñas y ventas.</p></div></div>
      <div className="row g-3 mb-4"><div className="col-md-4"><div className="admin-stat"><span>Productos en catálogo</span><strong>{products.length}</strong></div></div><div className="col-md-4"><div className="admin-stat"><span>Unidades en inventario</span><strong>{products.reduce((sum, p) => sum + p.stock, 0)}</strong></div></div><div className="col-md-4"><div className="admin-stat"><span>Productos en oferta</span><strong>{products.filter((p) => p.discount > 0).length}</strong></div></div><div className="col-md-4"><div className="admin-stat"><span>Stock bajo (5 o menos)</span><strong className={products.filter((p) => p.stock <= 5).length ? "text-danger" : ""}>{products.filter((p) => p.stock <= 5).length}</strong></div></div></div>
      <ul className="nav admin-tabs mb-4">
        <li className="nav-item">
          <button className={`nav-link${tab === 'productos' ? ' active' : ''}`} onClick={() => setTab('productos')}>
            Productos
          </button>
        </li>
        <li className="nav-item">
          <button className={`nav-link${tab === 'pedidos' ? ' active' : ''}`} onClick={() => setTab('pedidos')}>
            Pedidos
          </button>
        </li>
        {(['inventario','clientes','reseñas','reportes'] as const).map((name) => <li className="nav-item" key={name}><button className={`nav-link${tab === name ? ' active' : ''}`} onClick={() => setTab(name)}>{name[0].toUpperCase()+name.slice(1)}</button></li>)}
      </ul>

      {tab === 'pedidos' && (
        <>
          {orders.length === 0 && <div className="alert alert-info">No hay pedidos registrados.</div>}
          {orders.map((o) => <div key={o.id}><OrderCard order={o} showUser /><div className="d-flex align-items-center gap-2 mb-3"><label className="small" htmlFor={`status-${o.id}`}>Actualizar estado:</label><select id={`status-${o.id}`} className="form-select form-select-sm" style={{maxWidth:220}} value={o.status ?? 'Pendiente'} onChange={(e) => void changeStatus(o, e.target.value as Order['status'])}>{['Pendiente','Preparando','Enviado','Entregado','Cancelado'].map((v) => <option key={v}>{v}</option>)}</select></div></div>)}
        </>
      )}

      {tab === 'inventario' && <section className="admin-panel"><h5>Control de inventario</h5><p className="text-body-secondary">Los productos con cinco unidades o menos requieren reposición.</p><div className="admin-table table-responsive"><table className="table align-middle"><thead><tr><th>Producto</th><th>Stock</th><th>Estado</th></tr></thead><tbody>{products.map((p) => <tr key={p.id}><td>{p.name}</td><td>{p.stock}</td><td><span className={`badge ${p.stock === 0 ? 'text-bg-danger' : p.stock <= 5 ? 'text-bg-warning' : 'text-bg-success'}`}>{p.stock === 0 ? 'Agotado' : p.stock <= 5 ? 'Stock bajo' : 'Disponible'}</span></td></tr>)}</tbody></table></div></section>}
      {tab === 'clientes' && <section className="admin-panel"><h5>Clientes registrados</h5><div className="admin-table table-responsive"><table className="table align-middle"><thead><tr><th>Nombre</th><th>Correo</th><th>Tipo de cuenta</th></tr></thead><tbody>{customers.filter((c) => c.role !== 'admin').map((c) => <tr key={c.id}><td>{c.name}</td><td>{c.email}</td><td>Cliente</td></tr>)}</tbody></table></div></section>}
      {tab === 'reseñas' && <section className="admin-panel"><h5>Opiniones de clientes</h5>{reviews.length ? reviews.map((r) => <article className="review-card" key={r.id}><strong>{r.productName} · {r.userName}</strong><div className="review-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div><p className="mb-0">{r.comment}</p></article>) : <p className="text-body-secondary">Todavía no hay reseñas.</p>}</section>}
      {tab === 'reportes' && <section className="admin-panel"><h5>Resumen de ventas</h5><div className="row g-3"><div className="col-md-4"><div className="admin-stat"><span>Pedidos registrados</span><strong>{orders.length}</strong></div></div><div className="col-md-4"><div className="admin-stat"><span>Ingresos registrados</span><strong>{money(orders.filter((o) => o.status !== 'Cancelado').reduce((sum,o) => sum + o.total,0))}</strong></div></div><div className="col-md-4"><div className="admin-stat"><span>Ticket promedio</span><strong>{money(orders.length ? orders.filter((o) => o.status !== 'Cancelado').reduce((sum,o) => sum + o.total,0) / Math.max(1,orders.filter((o) => o.status !== 'Cancelado').length) : 0)}</strong></div></div></div><p className="small text-body-secondary mt-3">Los importes se calculan con los pedidos guardados en esta instalación.</p></section>}

      {tab === 'productos' && (
        <>
          <div className="admin-panel mb-4">
              <div className="d-flex justify-content-between align-items-center mb-4"><div><div className="section-kicker">Catálogo</div><h5 className="mb-0">{editing ? `Editar: ${editing.name}` : 'Añadir producto'}</h5></div><span className="badge text-bg-light border">{editing ? 'Edición' : 'Nuevo'}</span></div>
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="row g-3">
                <div className="col-md-4">
                  <label className="form-label" htmlFor="name">
                    Nombre
                  </label>
                  <input id="name" className={`form-control${errors.name ? ' is-invalid' : ''}`} {...register('name')} />
                  <div className="invalid-feedback">{errors.name?.message}</div>
                </div>
                <div className="col-md-3">
                  <label className="form-label" htmlFor="category">
                    Categoría
                  </label>
                  <select id="category" className={`form-select${errors.category ? ' is-invalid' : ''}`} {...register('category')}>
                    <option value="">Selecciona...</option>
                    {CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                  <div className="invalid-feedback">{errors.category?.message}</div>
                </div>
                <div className="col-md-2">
                  <label className="form-label" htmlFor="emoji">
                    Emoji
                  </label>
                  <input id="emoji" className={`form-control${errors.emoji ? ' is-invalid' : ''}`} {...register('emoji')} />
                  <div className="invalid-feedback">{errors.emoji?.message}</div>
                </div>
                <div className="col-md-6">
                  <label className="form-label" htmlFor="imageUrl">URL de imagen del producto</label>
                  <input id="imageUrl" type="url" placeholder="https://..." className={`form-control${errors.imageUrl ? ' is-invalid' : ''}`} {...register('imageUrl')} />
                  <div className="form-text">Pega el enlace directo de una imagen (JPG, PNG o WEBP).</div>
                  <div className="invalid-feedback">{errors.imageUrl?.message}</div>
                </div>
                <div className="col-md-6">
                  {imagePreview ? <img className="image-preview" src={imagePreview} alt="Vista previa del producto" onError={(event) => { event.currentTarget.style.display = 'none'; }} /> : <div className="image-preview d-flex align-items-center justify-content-center text-body-secondary">Vista previa de imagen</div>}
                </div>
                <div className="col-md-3">
                  <label className="form-label" htmlFor="price">
                    Precio (S/)
                  </label>
                  <input
                    id="price"
                    type="number"
                    step="0.01"
                    className={`form-control${errors.price ? ' is-invalid' : ''}`}
                    {...register('price', { valueAsNumber: true })}
                  />
                  <div className="invalid-feedback">{errors.price?.message}</div>
                </div>
                <div className="col-md-3">
                  <label className="form-label" htmlFor="discount">
                    Descuento (%)
                  </label>
                  <input
                    id="discount"
                    type="number"
                    className={`form-control${errors.discount ? ' is-invalid' : ''}`}
                    {...register('discount', { valueAsNumber: true })}
                  />
                  <div className="invalid-feedback">{errors.discount?.message}</div>
                </div>
                <div className="col-md-3">
                  <label className="form-label" htmlFor="stock">
                    Stock
                  </label>
                  <input
                    id="stock"
                    type="number"
                    className={`form-control${errors.stock ? ' is-invalid' : ''}`}
                    {...register('stock', { valueAsNumber: true })}
                  />
                  <div className="invalid-feedback">{errors.stock?.message}</div>
                </div>
                <div className="col-md-6 d-flex align-items-end gap-2">
                  <button className="btn btn-dark" disabled={isSubmitting}>
                    {editing ? 'Guardar cambios' : 'Crear producto'}
                  </button>
                  {editing && (
                    <button type="button" className="btn btn-outline-secondary" onClick={cancelEdit}>
                      Cancelar
                    </button>
                  )}
                </div>
              </form>
          </div>

          {loading && <div className="spinner-border" role="status" />}
          {error && <div className="alert alert-danger">{error}</div>}
          <div className="admin-table table-responsive">
            <table className="table table-sm align-middle">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Producto</th>
                  <th>Categoría</th>
                  <th>Precio final</th>
                  <th>Dscto.</th>
                  <th>Stock</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td><div className="d-flex align-items-center gap-2">{p.imageUrl ? <img className="admin-product-thumb" src={p.imageUrl} alt="" /> : <span className="admin-product-thumb d-flex align-items-center justify-content-center">{p.emoji}</span>}<strong>{p.name}</strong></div></td>
                    <td>{p.category}</td>
                    <td>{money(finalPrice(p))}</td>
                    <td>{p.discount}%</td>
                    <td>{p.stock}</td>
                    <td className="text-nowrap">
                      <button className="btn btn-sm btn-outline-primary me-1" onClick={() => startEdit(p)}>
                        Editar
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => void onDelete(p)}>
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
