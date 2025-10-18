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
        if (confirm(`¿Estás seguro de eliminar "${product.name}"?`)) {
            try {
                await deleteProduct(product.id.toString());
                toast.success('Producto eliminado exitosamente!');
                // Recargar la página para actualizar la lista
                window.location.reload();
            } catch (error) {
                toast.error('Error al eliminar el producto');
                console.error('Error al eliminar producto:', error);
            }
        }
    };
    return (
        <tr className="border-b ">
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
    );
}