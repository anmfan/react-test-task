import styles from "../product/styles.module.css";
import sliderStyles from "./styles.module.css"
import type {IProductColors} from "../products/types.ts";

const ProductImagesSlider = ({ selectedColor }: {selectedColor: IProductColors | null;}) => {
    return (
        <div className={styles.imageGallery}>
            <div className={sliderStyles.sliderWrapper}>
                {selectedColor?.images.map(image => (
                    <img key={image} id={"slide" + image} src={image} alt="изображение товара"/>
                ))}
            </div>
            <div className={sliderStyles.sliderNav}>
                {selectedColor?.images.map(image => (
                    <div key={image} id={"slide" + image} />
                ))}
            </div>
        </div>
    );
};

export default ProductImagesSlider;