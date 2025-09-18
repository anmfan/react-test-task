import styles from "../product/styles.module.css";
import {colorMap} from "../product/const.ts";
import type {IProductColors} from "../products/types.ts";
import {memo} from "react";

interface IProductColorsProps {
    colors: IProductColors[];
    handleSetSelectorColor: (newProduct: IProductColors) => void;
}

const ProductColors = memo(({colors, handleSetSelectorColor}: IProductColorsProps) => {
    console.log("render")
    return (
        colors.map(color => (
            <button onClick={() => handleSetSelectorColor(color)} key={color.id}  type="button">
                <div
                    className={styles.colorCircle}
                    style={{backgroundColor: colorMap[color.name]}}
                    title={color.name}
                ></div>
            </button>
        ))
    );
});

export default ProductColors;