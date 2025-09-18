export interface IProduct {
    id: number;
    colors: IProductColors[]
}

export interface IProductColors {
    id: number;
    images: string[];
    price: string;
    name: string;
    description: string;
    sizes: number[];
}

export interface IProductsListProps {
    products: IProduct[]
}