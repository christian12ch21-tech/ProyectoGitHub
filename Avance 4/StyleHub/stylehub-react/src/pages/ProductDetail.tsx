import { useEffect, useState, type FormEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { Product, ProductReview } from '../types';
import { getProducts } from '../services/productService';
import { createReview, getReviews } from '../services/reviewService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { finalPrice, money } from '../utils';

export default function ProductDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const { add } = useCart();
  const { showToast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [size, setSize] = useState('M');
  const [loading, setLoading] = useState(true);
  const refreshReviews = () => getReviews(Number(id)).then(setReviews).catch(() => setReviews([]));
  useEffect(() => {
    Promise.all([getProducts(), getReviews(Number(id))]).then(([items, feedback]) => {
      setProduct(items.find((p) => p.id === Number(id)) ?? null); setReviews(feedback);
    }).catch(() => showToast('No se pudo cargar el producto', 'danger')).finally(() => setLoading(false));
  }, [id]);
  const submitReview = async (event: FormEvent) => {
    event.preventDefault();
    if (!user || !product) return;
    if (comment.trim().length < 8) { showToast('Escribe una reseña de al menos 8 caracteres', 'warning'); return; }
    try {
      await createReview({ productId: product.id, productName: product.name, userId: user.id, userName: user.name, rating, comment: comment.trim(), date: new Date().toISOString() });
      setComment(''); await refreshReviews(); showToast('¡Gracias por compartir tu opinión!', 'success');
    } catch { showToast('No se pudo publicar la reseña', 'danger'); }
  };
  if (loading) return <div className="text-center py-5"><div className="spinner-border" /></div>;
  if (!product) return <div className="empty-state">Producto no encontrado. <Link to="/">Volver al catálogo</Link></div>;
  const average = reviews.length ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;
  return <>
    <div className="mb-3"><Link to="/" className="text-decoration-none">← Volver al catálogo</Link></div>
    <section className="detail-layout admin-panel">
      <div className="detail-image">{product.imageUrl ? <img src={product.imageUrl} alt={product.name}/> : <span>{product.emoji}</span>}</div>
      <div className="detail-info"><div className="section-kicker">{product.category}</div><h1 className="section-heading">{product.name}</h1>
        <div className="detail-rating">{reviews.length ? `★ ${average.toFixed(1)} · ${reviews.length} reseña(s)` : 'Aún sin reseñas'}</div>
        <div className="detail-price">{money(finalPrice(product))} {product.discount > 0 && <del>{money(product.price)}</del>}</div>
        <p className="text-body-secondary">Una prenda seleccionada para complementar tu estilo. Consulta disponibilidad antes de realizar tu compra.</p>
        <p className={product.stock > 0 ? 'text-success' : 'text-danger'}>{product.stock > 0 ? `${product.stock} unidades disponibles` : 'Producto agotado'}</p>
        <label className="form-label" htmlFor="detail-size">Talla</label><select id="detail-size" className="form-select mb-3" value={size} onChange={(e) => setSize(e.target.value)}>{['S','M','L','XL'].map((s) => <option key={s}>{s}</option>)}</select>
        <button className="btn btn-dark px-4" disabled={product.stock <= 0} onClick={() => add(product, size)}>Añadir al carrito</button>
      </div>
    </section>
    <section className="mt-5"><div className="d-flex justify-content-between align-items-end mb-3"><div><div className="section-kicker">Opiniones verificables por cuenta</div><h2 className="section-heading mb-0">Reseñas de clientes</h2></div><strong>{reviews.length ? `★ ${average.toFixed(1)} / 5` : 'Sé el primero en opinar'}</strong></div>
      {user ? <form className="admin-panel mb-4" onSubmit={submitReview}><h5>Comparte tu experiencia</h5><label className="form-label" htmlFor="rating">Tu puntuación</label><select id="rating" className="form-select mb-2" value={rating} onChange={(e) => setRating(Number(e.target.value))}>{[5,4,3,2,1].map((n) => <option key={n} value={n}>{'★'.repeat(n)} ({n}/5)</option>)}</select><label className="form-label" htmlFor="review-comment">Comentario</label><textarea id="review-comment" className="form-control mb-3" rows={3} value={comment} onChange={(e) => setComment(e.target.value)} placeholder="¿Qué te pareció este producto?"/><button className="btn btn-dark">Publicar reseña</button></form> : <div className="alert alert-secondary">Inicia sesión para dejar una reseña. <Link to="/login">Ingresar</Link></div>}
      {reviews.length ? reviews.map((r) => <article className="review-card" key={r.id}><div className="d-flex justify-content-between"><strong>{r.userName}</strong><small className="text-body-secondary">{new Date(r.date).toLocaleDateString('es-PE')}</small></div><div className="review-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5-r.rating)}</div><p className="mb-0">{r.comment}</p></article>) : <div className="empty-state">Todavía no hay reseñas para este producto.</div>}
    </section>
  </>;
}
