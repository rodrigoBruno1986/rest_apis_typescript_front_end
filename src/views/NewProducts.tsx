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
        const validatedProduct = addProduct(data);
      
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
            <div className="flex justify-between">
                <h2 className="text-2xl font-bold">Registrar producto</h2>
                <Link
                    to="/"
                    className="bg-indigo-600 text-white text-sm hover:bg-indigo-500 px-4 py-2 rounded-md"
                >
                    Volver a productos
                </Link>
            </div>

            <Form className="mt-10" method="post">
                <div className="mb-4">
                    <label className="text-gray-800" htmlFor="name">
                        Nombre Producto:
                    </label>
                    <input
                        id="name"
                        type="text"
                        className="mt-2 block w-full p-3 bg-gray-50"
                        placeholder="Nombre del Producto"
                        name="name"
                    />
                </div>
                <div className="mb-4">
                    <label className="text-gray-800" htmlFor="price">
                        Precio:
                    </label>
                    <input
                        id="price"
                        type="text"
                        value={price}
                        onChange={handlePriceChange}
                        className="mt-2 block w-full p-3 bg-gray-50"
                        placeholder="0.00"
                        name="price"
                        required
                    />
                    <small className="text-gray-500 text-sm">
                        Solo números y punto decimal (ej: 199.99)
                    </small>
                </div>
                <input
                    type="submit"
                    className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
                    value="Registrar Producto"
                />
            </Form>
        </>
    );
}
