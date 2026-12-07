// Punto de entrada: crea la aplicación Express y la pone a escuchar
import cors from 'cors';
import express from 'express';
import { logger } from './middlewares/logger.js';
import { errorHandler, notFound } from './middlewares/errors.js';
import { resourceRouter } from './routes/resource.js';

const app = express();
const PORT = process.env.PORT ?? 3001;

// Middlewares globales (se ejecutan en orden antes de las rutas)
app.use(cors()); // permite que React, Vue y Next consuman la API
app.use(express.json()); // convierte el body JSON en req.body
app.use(logger);

app.get('/', (req, res) => {
  res.json({ api: 'StyleHub', recursos: ['products', 'users', 'coupons', 'orders', 'reviews'] });
});

// Una ruta REST por cada recurso
for (const name of ['products', 'users', 'coupons', 'orders', 'reviews']) {
  app.use(`/${name}`, resourceRouter(name));
}

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`API StyleHub en http://localhost:${PORT}`);
});
