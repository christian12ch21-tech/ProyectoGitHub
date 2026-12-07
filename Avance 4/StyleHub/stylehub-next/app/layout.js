import 'bootstrap/dist/css/bootstrap.min.css';
import { CartProvider } from '@/components/CartProvider';
import Navbar from '@/components/Navbar';

export const metadata = { title: 'StyleHub Next', description: 'Tienda de ropa con Next.js' };

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <CartProvider>
          <Navbar />
          <main className="container py-4">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
