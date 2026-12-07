# StyleHub: React, Vue, Next.js y Express

## Ejecutar (Node.js 22 o superior)

```bash
npm run instalar
npm start
```

| Aplicación | Dirección |
|---|---|
| API Express | http://localhost:3001 |
| React (tienda completa) | http://localhost:5173 |
| Vue | http://localhost:5174 |
| Next.js | http://localhost:3002 |

Cuentas: `admin@stylehub.com / admin123` · `cliente@stylehub.com / cliente123`
Cupones: `STYLE10`, `UTP20`, `BLACK30`

## 1. Integración en React (`stylehub-react/`)

| Tema | Dónde está |
|---|---|
| Navegación | `src/App.tsx`, `components/Navbar.tsx`, `components/ProtectedRoute.tsx` |
| Componentes | `src/components/`, `src/pages/` |
| Hooks | `src/hooks/`, `src/context/`, `pages/Home.tsx` |
| Servicios | `src/services/` (Fetch, Axios, Alova) consumiendo Express |

## 2. Vue.js y Next.js

### Conceptos
- **Vue.js:** framework progresivo para interfaces. Usa componentes en un archivo (`.vue`) con plantilla, lógica y estilos, y reactividad con `ref` y `computed`.
- **Next.js:** framework basado en React. Añade rutas por carpetas, renderizado en el servidor y Server Components.

### Instalación y creación desde cero
```bash
npm create vue@latest mi-app-vue
cd mi-app-vue
npm install
npm run dev
```
```bash
npx create-next-app@latest mi-app-next
cd mi-app-next
npm run dev
```

### Comparación
| Criterio | Vue.js | Next.js |
|---|---|---|
| Base | Framework propio | React |
| Sintaxis | Plantillas HTML con `v-if`, `v-for`, `v-model` | JSX / TSX |
| Rutas | Vue Router (`src/router/index.js`) | Carpetas dentro de `app/` |
| Ruta dinámica | `/producto/:id` | `app/producto/[id]/page.js` |
| Renderizado por defecto | En el navegador (con Vite) | En el servidor |
| Estado compartido | Composables, Pinia | Context u otras librerías, en Client Components |
| Datos en este proyecto | `onMounted` + `fetch` | `await fetch` en un Server Component |
| Uso típico | Interfaces y SPA, adopción gradual | Sitios con SEO y aplicaciones full-stack |

Vue también puede renderizar en el servidor usando Nuxt.

## 3. Express JS (`api-express/`)

**Concepto:** framework minimalista de Node.js para crear servidores y APIs. Se basa en **rutas** y **middlewares**.

### Instalación
```bash
mkdir mi-api
cd mi-api
npm init -y
npm install express cors
```

### Aplicación mínima (`index.js`)
```js
const express = require('express');
const app = express();

app.get('/', (req, res) => res.json({ mensaje: 'Hola desde Express' }));

app.listen(3000, () => console.log('http://localhost:3000'));
```

### Endpoints
Recursos: `products`, `users`, `coupons`, `orders`, `reviews`.

| Método | Ruta | Acción |
|---|---|---|
| GET | `/products` | Listar (admite `?category=Mujer`, `?discount_gte=1`, `?_sort=price&_order=desc`) |
| GET | `/products/:id` | Obtener uno |
| POST | `/products` | Crear |
| PUT | `/products/:id` | Reemplazar |
| PATCH | `/products/:id` | Actualizar campos |
| DELETE | `/products/:id` | Eliminar |

> Es una demo académica: la API no tiene autenticación y guarda las contraseñas en texto plano. No sirve para publicarla tal cual.
