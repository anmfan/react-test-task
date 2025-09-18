import type {IProductsListProps} from "../products/types.ts";
import styles from "./style.module.css"
import {Link} from "react-router-dom";
import {ROUTES_ENDPOINTS} from "../routes/consts.tsx";

const ProductsList = ({ products }: IProductsListProps) => {
    return (
        <div className={styles.productsFlex}>
            {products.map(product => (
                <Link key={product.id} to={ROUTES_ENDPOINTS.getProduct(product.id)}>
                    <div className={styles.productCard}>
                        {product.colors[0].images[0] && (
                            <img
                                src={product.colors[0].images[0]}
                                alt={product.colors[0].description}
                                className={styles.productImage}
                            />
                        )}

                        <h3 className={styles.productTitle}>
                            {product.colors[0].description || "Без описания"}
                        </h3>

                        <p className={styles.productPrice}>
                            {product.colors[0]?.price + " ₽" || "Цена не указана"}
                        </p>
                    </div>
                </Link>
            ))}
        </div>
    );
};

export default ProductsList;