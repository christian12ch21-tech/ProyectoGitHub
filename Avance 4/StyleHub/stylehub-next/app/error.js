'use client';

export default function ErrorPage({ reset }) {
  return (
    <div className="alert alert-danger">
      No se pudo conectar con la API Express (puerto 3001).
      <button className="btn btn-sm btn-outline-danger ms-3" onClick={reset}>Reintentar</button>
    </div>
  );
}
