import {Link} from "react-router-dom";
import {ROUTES_ENDPOINTS} from "../routes/consts.tsx";

const Header = () => {
    return (
        <header style={{padding: "10px"}}>
            <Link to={ROUTES_ENDPOINTS.PRODUCTS}>Продукты</Link>
        </header>
    );
};

export default Header;