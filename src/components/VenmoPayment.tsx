import React from 'react';
import { processPayment } from '../utils/venmoIntegration';

const VenmoPayment: React.FC<{ amount: number; onSuccess: () => void; onError: (error: string) => void; }> = ({ amount, onSuccess, onError }) => {
    const handlePayment = async () => {
        try {
            await processPayment(amount);
            onSuccess();
        } catch (error) {
            onError(error.message);
        }
    };

    return (
        <div>
            <h2>Venmo Payment</h2>
            <p>Total Amount: ${amount.toFixed(2)}</p>
            <button onClick={handlePayment}>Pay with Venmo</button>
        </div>
    );
};

export default VenmoPayment;