import { createBrowserRouter } from 'react-router-dom';
import Layouts from './layouts/Layouts';
import Products, {loader as productsLoader} from './views/Products';
import NewProducts, { action as newProductAction } from './views/NewProducts';
import EditProducts, { action as editProductAction, loader as editProductLoader } from './views/EditProducts';

// Componente para páginas no encontradas
function NotFound() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-8">Página no encontrada</p>
        <a
          href="/"
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        >
          Volver al inicio
        </a>
      </div>
    </div>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layouts />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Products />,
        loader: productsLoader,
      },
      {
        path: 'products',
        element: <Products />,
        loader: productsLoader,
      },
      {
        path: 'products/new',
        element: <NewProducts />,
        action: newProductAction,
      },
      {
        path: 'products/:id/edit',
        element: <EditProducts />,
        action: editProductAction,
        loader: editProductLoader,
      },
    ],
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default router;
