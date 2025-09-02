import { useState } from "react";

export const CartSummary = () => {
    const initialCart = [
        { id: "a1", name: "Mouse", price: 15, qty: 2 },
        { id: "b2", name: "Keyboard", price: 35, qty: 1 },
    ];

    const [cart, setCart] = useState(initialCart);

    const handleQty = (index, value) => {
        const updateCart = [...cart];
        updateCart[index].qty = Number(value);
        setCart(updateCart);
    };

    let subtotal = 0;
    for (let i = 0; i < cart.length; i++) {
        subtotal += cart[i].price * cart[i].qty;
    }

    const tax = subtotal * 0.21;
    const total = subtotal + tax;

    return (
        <div>
            <h1>7.CartSummary</h1>

            {cart.map((item, index) => (
                <div key={item.id}>
                    {item.name} - {item.price} x{""}

                    <input
                        type="number"
                        min="0"
                        value={item.qty}
                        onChange={(event) => handleQty(index, event.target.value)} />
                </div>
            ))}

            <p>Subtotal: ${subtotal.toFixed(2)}</p>
            <p>Tax (21%): ${tax.toFixed(2)}</p>
            <p>Total: ${total.toFixed(2)}</p>
        </div>
    );
};