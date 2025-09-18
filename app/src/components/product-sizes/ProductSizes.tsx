import styles from "../product/styles.module.css";
import type {ISizes} from "../../hooks/useGetSizes.tsx";
import type {IProductColors} from "../products/types.ts";

interface IProductSizesProps {
    sizesIsExist: boolean;
    sizes: ISizes[];
    selectedColor: IProductColors | null;
}


const ProductSizes = ({ sizesIsExist, sizes, selectedColor }: IProductSizesProps) => {
    return (
        sizesIsExist
            ? <span className={styles.sizeButton}>Нет размеров</span>
            : (sizes.map(size => {
                    return (
                        selectedColor?.sizes.includes(size.id)
                            ? <span key={size.id} className={styles.sizeButton}>{size.label}</span>
                            : null
                    )})
            )
    );
};

export default ProductSizes;