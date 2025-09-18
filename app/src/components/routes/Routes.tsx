import {BrowserRouter, Route, Routes as PageRoutes} from "react-router-dom";
import {ROUTES_ENDPOINTS} from "./consts.tsx";
import NotFound from "../../pages/not-found/NotFound.tsx";
import { Products, Product } from "./consts.tsx";
import Layout from "../layout/Layout.tsx";

const Routes = () => {
    return (
        <BrowserRouter>
            <PageRoutes>
                <Route path="/" element={<Layout/>}>
                    <Route index element={<Products/>}/>
                    <Route path={ROUTES_ENDPOINTS.PRODUCT} element={<Product/>} />
                    <Route path={ROUTES_ENDPOINTS.NOT_FOUND} element={<NotFound/>} />
                </Route>
            </PageRoutes>
        </BrowserRouter>
    );
};

export default Routes;