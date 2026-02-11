import React from 'react';
import { useSelector } from 'react-redux';
import CheckoutForm from './CheckoutForm';

const Cart: React.FC = () => {
    const items = useSelector((state: any) => state.cart.items);
    const totalAmount = items.reduce((total: number, item: any) => total + item.price, 0);

    return (
        <div>
            <h2>Your Cart</h2>
            {items.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div>
                    <ul>
                        {items.map((item: any, index: number) => (
                            <li key={index}>
                                {item.name} - ${item.price.toFixed(2)}
                            </li>
                        ))}
                    </ul>
                    <h3>Total: ${totalAmount.toFixed(2)}</h3>
                    <CheckoutForm />
                </div>
            )}
        </div>
    );
};

export default Cart;