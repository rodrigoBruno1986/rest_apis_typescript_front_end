import { object, string, number, boolean, type InferOutput } from 'valibot';

export const DrafProductSchema = object({
    name: string(),
    price: number(),
});


export const ProductSchema = object({
    id: number(),
    name: string(),
    price: string(), // El servidor devuelve price como string
    available: boolean(), // El servidor devuelve available (no availability)
});

export type ProductLoaderData = {
    product: Products[0] | null;
    error?: string;
};

export type DraftProduct = InferOutput<typeof DrafProductSchema>;
export type Products = Array<InferOutput<typeof ProductSchema>>;

