import { safeParse, array } from 'valibot';
import axios from 'axios';
import { DrafProductSchema, ProductSchema, type Products } from '../types';

type ProductData = {
    [k: string]: FormDataEntryValue;
};

export default async function addProduct(product: ProductData) {
    try {
        // Convertir el precio de string a number
        const productWithNumber = {
            name: product.name as string,
            price: parseFloat(product.price as string)
        };


        const result = safeParse(DrafProductSchema, productWithNumber);

        if (!result.success) {
            throw new Error('Invalid product data');
        }

        // Enviar al backend
        const url = `${import.meta.env.VITE_API_URL}/api/products`;
        const { data } = await axios.post(url, {
            name: result.output.name,
            price: result.output.price
        });

        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}


export async function getProducts(): Promise<Products> {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products`;
        const { data } = await axios.get(url);

        // Los datos están en data.data
        const result = safeParse(array(ProductSchema), data.data);

        if (!result.success) {
            throw new Error('Invalid products data from server');
        }

        return result.output;

    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function getProductById(id: string | undefined) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        const { data } = await axios.get(url);

        // Los datos están en data.data - validar como objeto individual, no array
        const result = safeParse(ProductSchema, data.data);

        if (!result.success) {
            throw new Error('Invalid product data from server');
        }

        return result.output;

    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function updateProduct(data: ProductData, id: string) {
    console.log('data:', data);
    console.log('id:', id);
    
    try {
        // Validar solo los datos del formulario con DrafProductSchema
        const result = safeParse(DrafProductSchema, {
            name: data.name as string,
            price: parseFloat(data.price as string)
        });

        if (result.success) {
            // Preparar datos para enviar al backend
            const updateData = {
                name: result.output.name,
                price: result.output.price,
                available: data.availability === 'true'
            };
            
            const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
            const { data: responseData } = await axios.put(url, updateData);       
            return responseData;
        } else {
            throw new Error('Invalid product data');
        }

    } catch (error) {
        console.error(error);
        throw error;
    }
}

export async function deleteProduct(id: string) {
    try {
        const url = `${import.meta.env.VITE_API_URL}/api/products/${id}`;
        const { data } = await axios.delete(url);
        return data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}

