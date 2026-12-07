# StyleHub — Avance 3 (React)

Tienda de ropa en **React + TypeScript** para JavaScript Avanzado (Unidad 3, hasta *Servicios en React*).

## Cómo ejecutarlo

```bash
npm install
npm run start     # levanta la API Express (3001) y la web (5173)
# antes, una sola vez: cd ../api-express && npm install
```

Abre http://localhost:5173

Cuentas de prueba: `admin@stylehub.com / admin123` · `cliente@stylehub.com / cliente123`
Cupones de prueba: `STYLE10`, `UTP20`, `BLACK30`

## Temario aplicado

| Tema de la unidad | Dónde está |
|---|---|
| Introducción: Vite, JSX, **TSX**, **Bootstrap** | Todo el proyecto (`.tsx`), `main.tsx` importa Bootstrap |
| **Navegación** (React Router) | `App.tsx`, `components/Navbar.tsx`, `ProtectedRoute.tsx` |
| **Componentes** | `components/` (Navbar, ProductCard, OrderCard, OffersStrip, Layout) |
| **Formularios** (React Hook Form + Zod) | `pages/Login`, `Register`, `Checkout`, `Cart` (cupón), `Admin` |
| **State Hooks** (`useState`, `useMemo`, `useEffect`) | `pages/Home.tsx`, `hooks/useProducts.ts`, `hooks/useLocalStorage.ts` |
| **Context Hooks** (`createContext`, `useContext`) | `context/` (Auth, Cart, Wishlist, Toast) |
| **Ref Hooks** (`useRef`) | `pages/Home.tsx` (enfoque del buscador) |
| **Resource Hooks** (`use`, Suspense) | `components/OffersStrip.tsx`, `context/ThemeContext.tsx` |
| **Fetch API** | `services/productService.ts` |
| **Axios** | `services/authService.ts`, `orderService.ts`, `adminService.ts` |
| **Alova** | `services/couponService.ts` |
| Servicios REST con back-end JSON | `../api-express` (Express + `db.json`) |

## Funcionalidades

Catálogo con filtros, buscador y orden · ofertas · carrito (producto + talla) con stock · cupones · favoritos ·
login/registro · checkout con validaciones · historial de pedidos · panel admin (CRUD de productos y pedidos) ·
modo oscuro/claro · notificaciones toast.

## Funciones añadidas en esta versión

- Ficha individual por producto en `/producto/:id`, con selector de talla y reseñas.
- Reseñas de clientes con sesión iniciada, guardadas en el recurso `reviews` de `api-express/db.json`.
- Notificaciones de cambios de pedidos, basadas en el estado del pedido.
- Administración de estados: Pendiente, Preparando, Enviado, Entregado y Cancelado.
- Panel admin con inventario y alertas de stock bajo, clientes, reseñas y resumen de ventas.

Las reseñas y pedidos se guardan en el `db.json` local mediante la API Express. Esta aplicación es una demostración académica/local: antes de publicarla como tienda real se necesita un backend seguro, autenticación protegida, pagos reales y políticas de privacidad.
