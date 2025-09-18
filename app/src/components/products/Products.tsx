import ProductsList from "../products-list/ProductsList.tsx"
import useGetProducts from "../../hooks/useGetProducts.tsx";

const Products = () => {
    const { products, error } = useGetProducts()

    return (
        <>
            {error ? <h1>{error}</h1> : null}
            <ProductsList products={products}/>
        </>
    );
};

export default Products;