import { useEffect, useState } from "react";
import axios from "axios";
import Products from "./products";

const Read = () => {
    const [myProducts, setProducts] = useState([]);

    const Reload = () => {
        console.log("Reloading product data...");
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