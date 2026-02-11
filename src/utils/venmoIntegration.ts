import { Venmo } from 'venmo-api'; // Assuming a Venmo API package is available

const venmo = new Venmo({
    clientId: 'YOUR_CLIENT_ID', // Replace with your Venmo client ID
    clientSecret: 'YOUR_CLIENT_SECRET', // Replace with your Venmo client secret
});

export const processPayment = async (amount: number, userId: string) => {
    try {
        const payment = await venmo.pay({
            userId,
            amount,
            note: 'Payment for Sourdough Order',
        });
        return payment;
    } catch (error) {
        console.error('Payment processing error:', error);
        throw new Error('Payment could not be processed');
    }
};