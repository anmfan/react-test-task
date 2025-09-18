import { lazy } from "react";

export const Products = lazy(() => import('../products/Products'))
export const Product = lazy(() => import('../product/Product.tsx'))

export const ROUTES_ENDPOINTS = {
    PRODUCT: '/product/:id',
    getProduct: (id: string | number) => `/product/${id}`,
    PRODUCTS: '/',
    NOT_FOUND: '*'
}