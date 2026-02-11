import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    service: 'gmail', // Use your email service
    auth: {
        user: process.env.EMAIL_USER, // Your email address
        pass: process.env.EMAIL_PASS, // Your email password
    },
});

export const sendOrderEmail = async (userInfo, selectedItems) => {
    const { name, address, email } = userInfo;
    const itemsList = selectedItems.map(item => `${item.name} - $${item.price}`).join('\n');

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Your Sourdough Order',
        text: `Hello ${name},\n\nThank you for your order!\n\nItems:\n${itemsList}\n\nDelivery Address:\n${address}\n\nBest,\nSourdough Food App`,
    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Order email sent successfully');
    } catch (error) {
        console.error('Error sending order email:', error);
    }
};