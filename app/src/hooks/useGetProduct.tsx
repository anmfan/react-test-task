import {useEffect, useState} from "react";
import {getProduct} from "../services/api.ts";
import type {IProduct, IProductColors} from "../components/products/types.ts";

const useGetProduct = (id: string) => {
    const [product, setProduct] = useState<IProduct | null>(null)
    const [selectedColor, setSelectedColor] = useState<IProductColors | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<string>("")

    useEffect(() => {
        (async function getData() {
            try {
                const data = await getProduct(Number(id))
                setProduct(data)
                setSelectedColor(data?.colors[0])
                setIsLoading(false)
            } catch (err) {
                setError(err as string)
            }
        }())
    }, []);

    const handleAddSelectedColor = (newProduct: IProductColors) => {
        setSelectedColor(newProduct)
    }

    return { product, error, selectedColor, handleAddSelectedColor, isLoading }
};

export default useGetProduct;