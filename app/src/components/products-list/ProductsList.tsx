import type {IProductsListProps} from "../products/types.ts";
import styles from "./style.module.css"
import {Link} from "react-router-dom";
import {ROUTES_ENDPOINTS} from "../routes/consts.tsx";

const ProductsList = ({ products }: IProductsListProps) => {
    return (
        <div className={styles.productsFlex}>
            {products.map(product => {
                const { description, images, price } = product.colors[0]

                return (
                    <Link key={product.id} to={ROUTES_ENDPOINTS.getProduct(product.id)}>
                        <article className={styles.productCard}>
                            {images[0] && (
                                <img
                                    src={images[0]}
                                    alt={description}
                                    className={styles.productImage}
                                />
                            )}

                            <h3 className={styles.productTitle}>
                                {description || "Без описания"}
                            </h3>

                            <p className={styles.productPrice}>
                                {price + " ₽" || "Цена не указана"}
                            </p>
                        </article>
                    </Link>
                )
            })}
        </div>
    );
};

export default ProductsList;