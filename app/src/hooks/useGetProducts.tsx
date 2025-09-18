import {useEffect, useState} from "react";
import type {IProduct} from "../components/products/types.ts";
import {getProducts} from "../services/api.ts";

const useGetProducts = () => {
    const [products, setProducts] = useState<IProduct[]>([])
    const [error, setError] = useState<string>("")

    useEffect(() => {
        (async function getData() {
            try {
                const data = await getProducts()
                setProducts(data)
            } catch (err) {
                setError(err as string)
            }
        }())
    }, []);

    return { products, error }
};

export default useGetProducts;