import { useNavigate } from 'react-router-dom';
import { type Products } from '../types';
import PriceFormat from '../utils/PriceFormat';
import { deleteProduct } from '../services/ProductService';
import toast from 'react-hot-toast';

// Extraer el tipo individual de Products
type Product = Products[0];

type ProductDetailsProps = {
    product: Product;
}

export default function ProductDetails({ product }: ProductDetailsProps) {
    const navigate = useNavigate();

    const handleDelete = async () => {
        try {
            await deleteProduct(product.id.toString());
            toast.success('Producto eliminado exitosamente!');
            // Recargar la página para actualizar la lista
            window.location.reload();
        } catch (error) {
            toast.error('Error al eliminar el producto');
            console.error('Error al eliminar producto:', error);
        }
    };
    return (
        <>
            {/* Vista de escritorio - Tabla */}
            <tr className="border-b hidden md:table-row">
                <td className="p-3 text-lg text-gray-800 text-center py-4">
                    {product.name}
                </td>
                <td className="p-3 text-lg text-gray-800 text-center py-4">
                    {PriceFormat(Number(product.price))}
                </td>
                <td className="p-3 text-lg text-gray-800 text-center py-4">
                    {product.available ? 'Disponible' : 'No disponible'}
                </td>
                <td className="p-3 text-lg text-gray-800 text-center py-4">
                    <div className="flex gap-2 justify-center">
                        <button
                            onClick={() => {
                                navigate(`/products/${product.id}/edit`, {
                                    state: { product },
                                });
                            }}
                            className="bg-blue-500 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm cursor-pointer"
                        >
                            Editar
                        </button>
                        <button
                            onClick={handleDelete}
                            className="bg-red-500 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                        >
                            Eliminar
                        </button>
                    </div>
                </td>
            </tr>

            {/* Vista móvil - Tarjeta */}
            <div className="md:hidden bg-white rounded-lg shadow-md p-4 mb-4 border border-gray-200">
                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-gray-800 truncate flex-1 mr-2">
                        {product.name}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        product.available 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                    }`}>
                        {product.available ? 'Disponible' : 'No disponible'}
                    </span>
                </div>
                
                <div className="text-xl font-bold text-indigo-600 mb-4">
                    {PriceFormat(Number(product.price))}
                </div>
                
                <div className="flex gap-2">
                    <button
                        onClick={() => {
                            navigate(`/products/${product.id}/edit`, {
                                state: { product },
                            });
                        }}
                        className="flex-1 bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
                    >
                        Editar
                    </button>
                    <button
                        onClick={handleDelete}
                        className="flex-1 bg-red-500 hover:bg-red-700 text-white px-4 py-2 rounded text-sm font-medium transition-colors"
                    >
                        Eliminar
                    </button>
                </div>
            </div>
        </>
    );
}