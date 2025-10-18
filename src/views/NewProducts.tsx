import { Link, Form, useActionData, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useEffect, useState } from 'react';
import addProduct from '../services/ProductService';

export async function action({ request }: { request: Request }) {
    const formData = await request.formData();
    const data = Object.fromEntries(formData);

    let error = '';
    if (Object.values(data).includes('')) {
        error = 'Todos los campos son requeridos';
    }
    if (error.length) {
        return { error };
    }

    try {
        await addProduct(data);
      
        return { success: true };
    } catch (error) {
        console.error('Error al crear producto:', error);
        return { error: 'Error al crear el producto. Verifica los datos.' };
    }
}

export default function NewProducts() {
    const [price, setPrice] = useState('');
    const navigate = useNavigate();

    const actionData = useActionData() as
        | { error?: string; success?: boolean }
        | undefined;
    const error = actionData?.error;
    const success = actionData?.success;

    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        // Solo permite números y un punto decimal
        if (/^\d*\.?\d*$/.test(value)) {
            setPrice(value);
        }
    };

    useEffect(() => {
        if (error) {
            toast.error(error);
        }
        if (success) {
            toast.success('Producto registrado exitosamente!');
            setTimeout(() => {
                navigate('/products');
            }, 1000);
        }
    }, [error, success, navigate]);

    return (
        <>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Registrar producto</h2>
                <Link
                    to="/"
                    className="bg-indigo-600 text-white text-sm hover:bg-indigo-500 px-4 py-2 rounded-md transition-colors w-full sm:w-auto text-center"
                >
                    Volver a productos
                </Link>
            </div>

            <div className="max-w-2xl mx-auto">
                <Form className="bg-white rounded-lg shadow-md p-6" method="post">
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                            Nombre del Producto
                        </label>
                        <input
                            id="name"
                            type="text"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            placeholder="Ingresa el nombre del producto"
                            name="name"
                            required
                        />
                    </div>
                    
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="price">
                            Precio
                        </label>
                        <input
                            id="price"
                            type="text"
                            value={price}
                            onChange={handlePriceChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            placeholder="0.00"
                            name="price"
                            required
                        />
                        <p className="text-gray-500 text-xs mt-1">
                            Solo números y punto decimal (ej: 199.99)
                        </p>
                    </div>
                    
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        Registrar Producto
                    </button>
                </Form>
            </div>
        </>
    );
}
