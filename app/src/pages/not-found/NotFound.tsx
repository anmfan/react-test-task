import {Link} from "react-router-dom";
import {ROUTES_ENDPOINTS} from "../../components/routes/consts.tsx";

const NotFound = () => {
    return (
        <div>
            <h1>Страница не найдена</h1>
            <Link to={ROUTES_ENDPOINTS.PRODUCTS}>Домой</Link>
        </div>
    );
};

export default NotFound;