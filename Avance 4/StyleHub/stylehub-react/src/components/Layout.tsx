import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <>
      <Navbar />
      <main className="container py-4">
        <Outlet />
      </main>
      <footer className="site-footer text-center">
        <div className="brand text-white mb-2">✦ StyleHub</div>
        <div className="footer-links">
          <a href="/#catalogo">Catálogo</a>
          <a href="/favoritos">Favoritos</a>
          <a href="/carrito">Carrito</a>
          <a href="/pedidos">Mis pedidos</a>
        </div>
        <small>Estilo que habla por ti · Colección 2026</small>
      </footer>
    </>
  );
}
