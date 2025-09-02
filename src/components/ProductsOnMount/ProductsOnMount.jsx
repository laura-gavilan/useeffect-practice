import { useEffect, useState } from "react";

export const ProductsOnMount = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchProducts = async () => {
        try {
            const response = await fetch("https://fakestoreapi.com/products");
            const data = await response.json();
            console.log("Productos", data);
            setProducts(data);
        } catch (error) {
            console.log(error);
            setError("Error. No se pueden cargar los productos");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    if (loading) {
        console.log("Loading...");
    }

    if (error) {
        console.log("Error", error);
    }

    return (
        <div>
            <h1>5.ProductsOnMount</h1>
            <h2>Lista de productos</h2>
            <ul>
                {products.map((product) => (
                    <li key={product.id}>
                        {product.title} - {product.price}
                    </li>
                ))}
            </ul>
        </div>
    );
};