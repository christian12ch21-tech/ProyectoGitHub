// Router CRUD reutilizable: GET, POST, PUT, PATCH y DELETE
import { Router } from 'express';
import { db, save } from '../db.js';

// Filtros por query: ?campo=valor, ?campo_gte=n, ?_sort=campo&_order=desc
function applyQuery(list, query) {
  const { _sort, _order, ...filters } = query;
  let result = list.filter((item) =>
    Object.entries(filters).every(([key, value]) => {
      if (key.endsWith('_gte')) return item[key.slice(0, -4)] >= Number(value);
      if (key.endsWith('_lte')) return item[key.slice(0, -4)] <= Number(value);
      return String(item[key]) === String(value);
    }),
  );
  if (_sort) {
    const dir = _order === 'desc' ? -1 : 1;
    result = result.toSorted((a, b) => (a[_sort] > b[_sort] ? dir : a[_sort] < b[_sort] ? -dir : 0));
  }
  return result;
}

export function resourceRouter(name) {
  const router = Router();
  const nextId = () => Math.max(0, ...db[name].map((x) => x.id)) + 1;

  // Carga el elemento una sola vez para todas las rutas con :id
  router.param('id', (req, res, next, id) => {
    req.index = db[name].findIndex((x) => x.id === Number(id));
    if (req.index === -1) return res.status(404).json({ error: 'No encontrado' });
    next();
  });

  router.get('/', (req, res) => res.json(applyQuery(db[name], req.query)));

  router.get('/:id', (req, res) => res.json(db[name][req.index]));

  router.post('/', (req, res) => {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: 'El cuerpo está vacío' });
    }
    const item = { ...req.body, id: nextId() };
    db[name].push(item);
    save();
    res.status(201).json(item);
  });

  // PUT reemplaza el elemento completo
  router.put('/:id', (req, res) => {
    const item = { ...req.body, id: db[name][req.index].id };
    db[name][req.index] = item;
    save();
    res.json(item);
  });

  // PATCH cambia solo los campos enviados
  router.patch('/:id', (req, res) => {
    const current = db[name][req.index];
    const item = { ...current, ...req.body, id: current.id };
    db[name][req.index] = item;
    save();
    res.json(item);
  });

  router.delete('/:id', (req, res) => {
    db[name].splice(req.index, 1);
    save();
    res.status(204).end();
  });

  return router;
}
