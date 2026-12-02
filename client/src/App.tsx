import { Link, Route, Routes } from 'react-router-dom';
import { ProductMySQLView } from './features/products/ProductMySQLView';

// Componente raíz de la aplicación.
// Define el árbol de rutas: la vista de productos sobre MySQL es la pantalla principal.
// Las vistas de presentación viven en src/features; el acceso a datos pasa por src/services.

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>Gestión de productos</h1>
        <nav aria-label="Navegación principal">
          <ul>
            <li>
              <Link to="/mysql/products">Productos MySQL</Link>
            </li>
          </ul>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<ProductMySQLView />} />
          <Route path="/mysql/products" element={<ProductMySQLView />} />
          <Route
            path="*"
            element={
              <section>
                <h2>Página no encontrada</h2>
                <p>La ruta solicitada no existe en la aplicación.</p>
              </section>
            }
          />
        </Routes>
      </main>
    </div>
  );
}