import {useParams} from "react-router-dom";
import styles from "./styles.module.css";
import useGetSizes from "../../hooks/useGetSizes.tsx";
import useGetProduct from "../../hooks/useGetProduct.tsx";
import NotFound from "../../pages/not-found/NotFound.tsx";
import ProductSizes from "../product-sizes/ProductSizes.tsx";
import ProductImagesSlider from "../product-images-slider/ProductImagesSlider.tsx";
import {useCallback} from "react";
import ProductColors from "../product-color/ProductColors.tsx";
import type {IProductColors} from "../products/types.ts";

const Product = () => {
    const { id } = useParams()
    const { sizes, error: sizesError } = useGetSizes()
    const { product, selectedColor, handleAddSelectedColor, isLoading, error: productError } = useGetProduct(id!)

    const handleSetSelectorColor = useCallback(
        (color: IProductColors) => handleAddSelectedColor(color), [])

    if (sizesError || productError) return <NotFound />

    if (isLoading) return <div>Loading...</div>

    const sizesIsExist = selectedColor?.sizes.length === 0

    return (
        <div className={styles.productPage}>
            <h1 className={styles.productTitle}>{selectedColor?.description}</h1>

            <div className={styles.productContainer}>
                <ProductImagesSlider selectedColor={selectedColor}/>

                <div className={styles.productInfo}>
                    <p className={styles.productPrice}>Цена: {selectedColor?.price} ₽</p>

                    <div className={styles.colorSelector}>
                        <p>Цвет:</p>
                        <div className={styles.colors}>
                            <ProductColors
                                colors={product!.colors}
                                handleSetSelectorColor={handleSetSelectorColor}
                            />
                        </div>
                    </div>

                    <div className={styles.sizeSelector}>
                        <p>Размеры:</p>
                        <div className={styles.sizes}>
                            <ProductSizes
                                sizes={sizes}
                                selectedColor={selectedColor}
                                sizesIsExist={sizesIsExist}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Product;