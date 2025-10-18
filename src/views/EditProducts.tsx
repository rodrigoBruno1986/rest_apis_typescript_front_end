import { Link, Form, useActionData, useNavigate, useLoaderData, type LoaderFunctionArgs, type ActionFunctionArgs } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useEffect } from 'react';
import { getProductById, updateProduct } from '../services/ProductService';
import type { Products, ProductLoaderData } from '../types';


export async function loader({ params }: LoaderFunctionArgs): Promise<{ product: Products[0] | null; error?: string }> {


    try {
        const product = await getProductById(params.id);
        return { product };
    } catch (error) {
        return { product: null, error: 'Producto no encontrado' };
    }
}

export async function action({ request, params }: ActionFunctionArgs) {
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
        if (!params.id) {
            return { error: 'ID de producto inválido.' };
        }
        await updateProduct(data, params.id as string);

        return { success: true };
    } catch (error) {
        return { error: 'Error al actualizar el producto. Verifica los datos.' };
    }
}

const availabilityOptions = [
    { name: 'Disponible', value: true },
    { name: 'No Disponible', value: false }
];

export default function EditProducts() {

    const navigate = useNavigate();

    // Usar loader data en lugar de location state
    const loaderData = useLoaderData() as ProductLoaderData;
    const product = loaderData.product;
    const loaderError = loaderData.error;



    const actionData = useActionData() as
        | { error?: string; success?: boolean }
        | undefined;
    const error = actionData?.error;
    const success = actionData?.success;



    // Manejar error del loader
    useEffect(() => {
        if (loaderError) {
            toast.error(loaderError);
            setTimeout(() => {
                navigate('/products');
            }, 2000);
        }
    }, [loaderError, navigate]);

    useEffect(() => {
        if (error) {
            toast.error(error);
        }
        if (success) {
            toast.success('Producto actualizado exitosamente!');
            setTimeout(() => {
                navigate('/products');
            }, 1000);
        }
    }, [error, success, navigate]);

    // Si hay error del loader, mostrar mensaje de error
    if (loaderError || !product) {
        return (
            <>
                <div className="flex justify-between">
                    <h2 className="text-2xl font-bold">Editar producto</h2>
                    <Link
                        to="/products"
                        className="bg-indigo-600 text-white text-sm hover:bg-indigo-500 px-4 py-2 rounded-md"
                    >
                        Volver a productos
                    </Link>
                </div>
                <div className="mt-10 text-center">
                    <p className="text-gray-600 text-lg">Cargando producto...</p>
                </div>
            </>
        );
    }

    return (
        <>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Editar producto</h2>
                <Link
                    to="/products"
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
                            defaultValue={product.name}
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
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            placeholder="0.00"
                            name="price"
                            required
                            defaultValue={product.price}
                        />
                        <p className="text-gray-500 text-xs mt-1">
                            Solo números y punto decimal (ej: 199.99)
                        </p>
                    </div>
                    
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="availability">
                            Disponibilidad
                        </label>
                        <select
                            id="availability"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                            name="availability"
                            defaultValue={product?.available?.toString() || 'true'}
                        >
                            {availabilityOptions.map(option => (
                                <option key={option.name} value={option.value.toString()}>
                                    {option.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-colors focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        Actualizar Producto
                    </button>
                </Form>
            </div>
        </>
    );
}
