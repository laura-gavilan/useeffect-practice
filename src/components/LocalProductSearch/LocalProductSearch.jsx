import { useState } from "react";


export const LocalProductSearch = () => {
    const products = [
        { id: 1, title: "T-Shirt", price: 12.99 },
        { id: 2, title: "Jeans", price: 39.9 },
        { id: 3, title: "Sneakers", price: 59.0 },
    ];

    const [query, setQuery] = useState("");

    const filteredProducts =
    query.length > 2
    ? products.filter((product) => 
        product.title.toLowerCase().includes(query.toLowerCase())
    )
    : products;


    return (
        <div>
            <h1>6. LocalProductSearch</h1>
            <input type="text"
            value={query}
            placeholder="Buscar producto"
            onChange={(event) => setQuery(event.target.value)} />

            <ul>
                {filteredProducts.length === 0 ? (
                    <li>No se encontraron productos</li>
                ) : (
                    filteredProducts.map((product) => (
                        <li key={product.id}>
                            {product.title} - {product.price}
                        </li>
                    ))
                )}
            </ul>
        </div>
    );
};