import React, { useState } from 'react';
import { sendOrderEmail } from '../utils/emailService';
import VenmoPayment from './VenmoPayment';

const CheckoutForm: React.FC = () => {
    const [name, setName] = useState('');
    const [address, setAddress] = useState('');
    const [items, setItems] = useState<string[]>([]); // This should be populated with selected items
    const [paymentSuccess, setPaymentSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await sendOrderEmail(name, address, items);
            setPaymentSuccess(true);
        } catch (error) {
            console.error('Error sending email:', error);
        }
    };

    return (
        <div>
            <h2>Checkout</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Name:</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="address">Address:</label>
                    <input
                        type="text"
                        id="address"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Submit Order</button>
            </form>
            {paymentSuccess && <VenmoPayment items={items} />}
        </div>
    );
};

export default CheckoutForm;