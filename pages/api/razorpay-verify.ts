import type { NextApiRequest, NextApiResponse } from 'next';
import Razorpay from 'razorpay';
import crypto from 'crypto';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end('Method Not Allowed');

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, orderData } = req.body;

  // Verify payment signature
  const generated_signature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(razorpay_order_id + '|' + razorpay_payment_id)
    .digest('hex');

  if (generated_signature !== razorpay_signature) {
    return res.status(400).json({ error: 'Payment verification failed' });
  }

  // If verification passes, place order in Firestore
  try {
    // Dynamically import your placeOrder function
    const { placeOrder } = await import('@/lib/firebase/orders');
    const { sendCustomerOrderEmail, sendAdminOrderNotification } = await import('@/lib/email/messaging');
    const { sendPaymentConfirmationMail } = await import('@/lib/mail');
    const orderId = await placeOrder(orderData);

    // Get user email
    const userEmail = orderData.userEmail || orderData.user?.email;
    
    // Send customer order confirmation email using modern email system
    if (userEmail) {
      try {
        console.log('Sending order confirmation email to', userEmail);
        await sendCustomerOrderEmail(userEmail, { id: orderId, ...orderData });
        console.log('Order confirmation email sent successfully');
      } catch (err) {
        console.error('Order confirmation email failed:', err);
      }
    }
    
    // Send payment confirmation email (optional separate notification)
    if (userEmail && razorpay_payment_id) {
      try {
        console.log('Sending payment confirmation email to', userEmail);
        await sendPaymentConfirmationMail(userEmail, { 
          id: razorpay_payment_id, 
          razorpay_payment_id,
          razorpay_order_id 
        });
        console.log('Payment confirmation email sent successfully');
      } catch (err) {
        console.error('Payment confirmation email failed:', err);
      }
    }
    
    // Send notification to admin using modern system
    try {
      console.log('Sending order notification to admin with data:', { id: orderId, ...orderData });
      await sendAdminOrderNotification({ id: orderId, ...orderData });
      console.log('Admin notification email sent successfully');
    } catch (err) {
      console.error('Admin notification email failed:', err);
      console.error('Error details:', err instanceof Error ? err.message : 'Unknown error');
    }

    return res.status(200).json({ success: true, orderId });
  } catch (err) {
    return res.status(500).json({ error: 'Order placement failed', details: err });
  }
}
