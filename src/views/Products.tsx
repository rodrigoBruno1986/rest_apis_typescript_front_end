import { Link, useLoaderData } from 'react-router-dom';
import { getProducts } from '../services/ProductService';
import { type Products } from '../types';
import ProductDetails from '../components/ProductDetails';


export async function loader() {
    try {
    
        const products = await getProducts();
     
        return products;
    } catch (error) {
        console.error('Error en loader:', error);
        return [];
    }
}

export default function Products() {
    const products = useLoaderData() as Products;



    // Validar que products existe y es un array
    if (!products || !Array.isArray(products)) {
        return (
            <div className="flex justify-center items-center h-64">
                <p className="text-gray-500">Cargando productos...</p>
                <p className="text-gray-400 text-sm mt-2">
                    Debug: {JSON.stringify(products)}
                </p>
            </div>
        );
    }

    return (
        <>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Productos</h2>
                <Link
                    to="/products/new"
                    className="bg-indigo-600 text-white text-sm hover:bg-indigo-500 px-4 py-2 rounded-md transition-colors w-full sm:w-auto text-center"
                >
                    Agregar producto
                </Link>
            </div>

            {/* Vista de escritorio - Tabla */}
            <div className="hidden md:block p-2">
                <table className="w-full mt-5 table-auto">
                    <thead className="bg-slate-800 text-white">
                        <tr>
                            <th className="p-2">Producto</th>
                            <th className="p-2">Precio</th>
                            <th className="p-2">Disponibilidad</th>
                            <th className="p-2">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((product) => (
                            <ProductDetails key={product.id} product={product} />
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Vista móvil - Lista de tarjetas */}
            <div className="md:hidden">
                {products.length === 0 ? (
                    <div className="text-center py-8">
                        <p className="text-gray-500 text-lg">No hay productos disponibles</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {products.map((product) => (
                            <ProductDetails key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
