
import { useEffect, useState } from "react";
import axios from "axios";
import Products from "./productsFitStore";

const Read = () => {
    const [myProducts, setProducts] = useState([]);

    const Reload = () => {
        axios.get('http://localhost:4000/api/products')
            .then((response) => {
                setProducts(response.data);
            })
            .catch((error) => {
                console.error("Error loading products:", error);
            });
    };

    useEffect(() => {
        Reload();
    }, []);

    return (
        <div>
            <Products myProducts={myProducts} Reload={Reload} />
        </div>
    );
};

export default Read;
