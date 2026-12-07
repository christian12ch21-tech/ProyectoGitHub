import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Order } from '../types';
import { useAuth } from '../context/AuthContext';
import { getOrdersByUser } from '../services/orderService';

export default function Notifications() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => { if (user) getOrdersByUser(user.id).then(setOrders).catch(() => setOrders([])).finally(() => setLoading(false)); }, [user]);
  const notices = orders.map((order) => ({ id: order.id, title: `Actualización del pedido #${order.id}`, body: `Tu pedido se encuentra: ${order.status ?? 'Pendiente de preparación'}.`, date: order.updatedAt ?? order.date, status: order.status ?? 'Pendiente' }));
  return <><div className="section-kicker">Tu cuenta</div><h1 className="admin-title">Notificaciones</h1><p className="text-body-secondary">Novedades y cambios en el estado de tus pedidos.</p>
    {loading ? <div className="spinner-border"/> : notices.length ? notices.map((n) => <article className="notification-card" key={n.id}><div className="notification-icon">{n.status === 'Entregado' ? '✓' : '📦'}</div><div className="flex-grow-1"><strong>{n.title}</strong><p className="mb-1">{n.body}</p><small className="text-body-secondary">{new Date(n.date).toLocaleString('es-PE')}</small></div><span className="badge text-bg-light border">{n.status}</span></article>) : <div className="empty-state">Aún no tienes notificaciones. Cuando realices una compra, podrás seguir sus novedades.<p className="mt-3"><Link to="/" className="btn btn-dark">Explorar catálogo</Link></p></div>}
  </>;
}
