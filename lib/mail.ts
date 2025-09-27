// Clean mail.js with essential error handling
import nodemailer from 'nodemailer';

// Create transporter
export const transporter = nodemailer.createTransport({
  service: 'gmail',
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER || 'rakeshgupta136a@gmail.com',
    pass: process.env.EMAIL_PASS || 'gqrtquffshdylnqi',
  },
  tls: {
    rejectUnauthorized: false
  },
  connectionTimeout: 30000,
  greetingTimeout: 30000,
  socketTimeout: 30000,
});

// Verify SMTP connection
transporter.verify(function(error: any, success: boolean) {
  if (error) {
    console.error('SMTP connection verification failed:', error.message);
  }
});

export const adminTransporter = transporter;

// Send admin order notification email
export async function sendAdminOrderNotificationMail(orderDetails: {
  items?: any[];
  id?: any;
  userEmail?: any;
  total?: any;
  paymentMethod?: any;
  status?: any;
  address?: any;
  createdAt?: string | number | Date;
  [key: string]: any;
}) {
  const adminEmail = "rakeshgupta136a@gmail.com";
  const senderEmail = process.env.EMAIL_USER || 'rakeshgupta136a@gmail.com';
  
  // Validate order details
  if (!orderDetails) {
    throw new Error('Order details are missing');
  }
  
  // Format the items for email display with more details and images
  const itemsHtml = orderDetails.items && Array.isArray(orderDetails.items) && orderDetails.items.length > 0
    ? orderDetails.items
        .map(
          (item) => {
            // Extract product details
            const product = item.product || item;
            const name = product?.name || item?.name || 'Product';
            const quantity = item?.quantity || 1;
            const price = product?.price || item?.price || 0;
            const totalPrice = price * quantity;
            const description = product?.description || item?.description || 'No description available';
            const category = product?.category || item?.category || 'N/A';
            const brand = product?.brand || item?.brand || 'N/A';
            
            // Get the first image if available
            const imageUrl = product?.images && Array.isArray(product.images) && product.images.length > 0 
              ? product.images[0] 
              : (item?.image || 'https://via.placeholder.com/100x100?text=No+Image');
            
            return `<tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">
                <table border="0" cellpadding="0" cellspacing="0" width="100%">
                  <tr>
                    <td width="90" valign="top">
                      <img src="${imageUrl}" alt="${name}" style="width: 80px; height: 80px; object-fit: cover; border: 1px solid #ddd;" />
                    </td>
                    <td valign="top" style="padding-left: 10px;">
                      <h3 style="margin: 0; font-size: 16px;">${name}</h3>
                      <p style="margin: 5px 0; font-size: 12px; color: #666;">${description.substring(0, 100)}${description.length > 100 ? '...' : ''}</p>
                      <p style="margin: 5px 0; font-size: 12px;"><strong>Brand:</strong> ${brand}</p>
                      <p style="margin: 5px 0; font-size: 12px;"><strong>Category:</strong> ${category}</p>
                    </td>
                  </tr>
                </table>
              </td>
              <td style="padding: 10px; text-align: center; border-bottom: 1px solid #ddd;">${quantity}</td>
              <td style="padding: 10px; text-align: right; border-bottom: 1px solid #ddd;">₹${price.toFixed(2)}</td>
              <td style="padding: 10px; text-align: right; border-bottom: 1px solid #ddd;">₹${totalPrice.toFixed(2)}</td>
            </tr>`;
          }
        )
        .join('')
    : '<tr><td colspan="4" style="text-align: center; padding: 10px;">No items</td></tr>';
  
  const mailOptions = {
    from: `Paribito <${senderEmail}>`,
    to: adminEmail,
    subject: `New Order Received! #${orderDetails.id || 'N/A'}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Order Notification</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }
          h1 { color: #e63946; border-bottom: 2px solid #e63946; padding-bottom: 10px; }
          h2 { color: #457b9d; margin-top: 20px; }
          table { width: 100%; border-collapse: collapse; margin: 20px 0; }
          th { background-color: #1d3557; color: white; padding: 10px; text-align: left; }
          .order-info { background-color: #f1faee; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
          .customer-info { background-color: #a8dadc; padding: 15px; border-radius: 5px; margin-bottom: 20px; }
          .total-row { font-weight: bold; background-color: #f1faee; }
        </style>
      </head>
      <body>
        <h1>New Order Received! #${orderDetails.id || 'N/A'}</h1>
        
        <div class="order-info">
          <h2>Order Information</h2>
          <p><strong>Order ID:</strong> ${orderDetails.id || 'N/A'}</p>
          <p><strong>Date:</strong> ${orderDetails.createdAt ? new Date(orderDetails.createdAt).toLocaleString() : 'N/A'}</p>
          <p><strong>Status:</strong> ${orderDetails.status || 'N/A'}</p>
          <p><strong>Payment Method:</strong> ${orderDetails.paymentMethod || 'N/A'}</p>
          <p><strong>Total Amount:</strong> ₹${orderDetails.total ? orderDetails.total.toFixed(2) : '0.00'}</p>
        </div>
        
        <div class="customer-info">
          <h2>Customer Information</h2>
          <p><strong>Name:</strong> ${orderDetails.userName || 'N/A'}</p>
          <p><strong>Email:</strong> ${orderDetails.userEmail || 'N/A'}</p>
          <p><strong>Phone:</strong> ${orderDetails.phone || (orderDetails.address && orderDetails.address.includes(',') ? orderDetails.address.split(',').pop().trim() : 'N/A')}</p>
          <p><strong>Shipping Address:</strong> ${orderDetails.address || 'N/A'}</p>
        </div>
        
        <h2>Order Details</h2>
        <table>
          <thead>
            <tr>
              <th style="width: 50%;">Product</th>
              <th style="width: 15%; text-align: center;">Quantity</th>
              <th style="width: 15%; text-align: right;">Unit Price</th>
              <th style="width: 20%; text-align: right;">Total</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
            <tr class="total-row">
              <td colspan="3" style="text-align: right; padding: 10px; border-top: 2px solid #333;"><strong>Subtotal:</strong></td>
              <td style="text-align: right; padding: 10px; border-top: 2px solid #333;">₹${orderDetails.subtotal ? orderDetails.subtotal.toFixed(2) : (orderDetails.total ? orderDetails.total.toFixed(2) : '0.00')}</td>
            </tr>
            <tr class="total-row">
              <td colspan="3" style="text-align: right; padding: 10px;"><strong>Shipping:</strong></td>
              <td style="text-align: right; padding: 10px;">${orderDetails.shipping === 0 ? "Free" : (orderDetails.shipping ? `₹${orderDetails.shipping.toFixed(2)}` : "₹0.00")}</td>
            </tr>
            ${orderDetails.tax ? `
            <tr class="total-row">
              <td colspan="3" style="text-align: right; padding: 10px;"><strong>Tax:</strong></td>
              <td style="text-align: right; padding: 10px;">₹${orderDetails.tax.toFixed(2)}</td>
            </tr>` : ''}
            <tr class="total-row">
              <td colspan="3" style="text-align: right; padding: 10px; border-top: 2px solid #333;"><strong>Grand Total:</strong></td>
              <td style="text-align: right; padding: 10px; border-top: 2px solid #333;">₹${orderDetails.total ? orderDetails.total.toFixed(2) : '0.00'}</td>
            </tr>
          </tbody>
        </table>
        
        <p style="margin-top: 30px; font-size: 12px; color: #666; text-align: center;">
          This is an automated notification from Paribito. Please do not reply to this email.
        </p>
      </body>
      </html>
    `,
  };
  
  try {
    const result = await transporter.sendMail(mailOptions);
    return result;
    
  } catch (error: any) {
    console.error('Failed to send admin notification email:', error.message);
    throw error;
  }
}

// Send customer order confirmation email
export async function sendOrderConfirmationMail(userEmail: string, orderDetails: {
  items?: any[];
  id?: any;
  total?: any;
  paymentMethod?: any;
  status?: any;
  address?: any;
  userName?: string;
  userEmail?: string;
  createdAt?: string | number | Date;
  [key: string]: any;
}) {
  const senderEmail = process.env.EMAIL_USER || 'rakeshgupta136a@gmail.com';
  
  // Validate order details and user email
  if (!userEmail || !orderDetails) {
    throw new Error('User email and order details are required');
  }
  
  // Format the items for email display
  const itemsHtml = orderDetails.items && Array.isArray(orderDetails.items) && orderDetails.items.length > 0
    ? orderDetails.items
        .map(
          (item) => {
            const product = item.product || item;
            const name = product?.name || item?.name || 'Product';
            const quantity = item?.quantity || 1;
            const price = product?.discountPrice || product?.price || item?.price || 0;
            const totalPrice = price * quantity;
            
            return `<tr>
              <td style="padding: 12px; border-bottom: 1px solid #ddd;">
                <strong>${name}</strong><br>
                <small style="color: #666;">Quantity: ${quantity}</small>
              </td>
              <td style="padding: 12px; text-align: right; border-bottom: 1px solid #ddd;">₹${totalPrice.toFixed(2)}</td>
            </tr>`;
          }
        )
        .join('')
    : '<tr><td colspan="2" style="text-align: center; padding: 12px;">No items</td></tr>';
  
  const mailOptions = {
    from: `Paribito <${senderEmail}>`,
    to: userEmail,
    subject: `Order Confirmed • #${orderDetails.id || 'N/A'}`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Order Confirmation - Paribito</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc; }
          .container { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #d4af37, #c99700); padding: 30px; text-align: center; color: white; }
          .content { padding: 30px; }
          .success-banner { background: #10b981; color: white; padding: 15px; text-align: center; margin-bottom: 20px; }
          table { width: 100%; border-collapse: collapse; margin: 15px 0; }
          th { background-color: #f1f5f9; padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
          .total-row { background-color: #f8fafc; font-weight: bold; }
          .footer { background: #1f2937; color: white; padding: 20px; text-align: center; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 24px;">🏆 Paribito</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">Your Order Confirmation</p>
          </div>
          
          <div class="success-banner">
            <strong>✅ Order Successfully Placed!</strong>
            <div style="font-size: 14px; margin-top: 5px;">Thank you for choosing Paribito</div>
          </div>
          
          <div class="content">
            <h2 style="color: #1f2937;">Hello ${orderDetails.userName || 'Valued Customer'}! 👋</h2>
            <p>Your order has been received and is being processed with care.</p>
            
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #374151;">Order Summary</h3>
              <p><strong>Order ID:</strong> #${orderDetails.id || 'N/A'}</p>
              <p><strong>Date:</strong> ${orderDetails.createdAt ? new Date(orderDetails.createdAt).toLocaleDateString('en-IN') : 'N/A'}</p>
              <p><strong>Payment Method:</strong> ${orderDetails.paymentMethod === 'cod' ? 'Cash on Delivery 💵' : 'Online Payment 💳'}</p>
              <p><strong>Status:</strong> <span style="color: #10b981; font-weight: bold; text-transform: capitalize;">${orderDetails.status || 'Confirmed'}</span></p>
            </div>
            
            <h3 style="color: #374151;">Your Items</h3>
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th style="text-align: right;">Amount</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
                <tr class="total-row">
                  <td style="padding: 15px 12px; border-top: 2px solid #d1d5db;">Total Amount</td>
                  <td style="padding: 15px 12px; text-align: right; border-top: 2px solid #d1d5db; font-size: 18px;">₹${orderDetails.total ? orderDetails.total.toFixed(2) : '0.00'}</td>
                </tr>
              </tbody>
            </table>
            
            <div style="background: #eff6ff; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #3b82f6;">
              <h3 style="margin-top: 0; color: #1e40af;">🚚 Delivery Address</h3>
              <p style="margin: 0;">${orderDetails.address || 'N/A'}</p>
            </div>
            
            <div style="background: #fef3c7; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #92400e;">📦 What's Next?</h3>
              <p style="margin: 0; color: #92400e;">We're preparing your order for shipment. You'll receive a tracking email once it's on the way!</p>
            </div>
            
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px; text-align: center;">
              <p style="margin: 0; color: #6b7280;">Need help? Contact our support team anytime!</p>
            </div>
          </div>
          
          <div class="footer">
            <h4 style="margin: 0 0 10px 0;">🏆 Paribito</h4>
            <p style="margin: 0; font-size: 14px;">Thank you for choosing us for your sporting needs!</p>
            <p style="margin: 5px 0 0 0; font-size: 12px; opacity: 0.8;">© 2025 Paribito. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Hi ${orderDetails.userName || "there"},

Thanks for your order!

Order #${orderDetails.id || 'N/A'}
Total: ₹${orderDetails.total ? orderDetails.total.toFixed(2) : '0.00'}
Status: ${orderDetails.status || 'Confirmed'}
Payment: ${orderDetails.paymentMethod || 'N/A'}

We'll notify you when it ships.

— Paribito Team`
  };
  
  try {
    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Customer order confirmation email sent successfully:', result.messageId);
    return result;
  } catch (error: any) {
    console.error('❌ Failed to send customer order confirmation email:', error.message);
    throw error;
  }
}

// Send customer payment confirmation email
export async function sendPaymentConfirmationMail(userEmail: string, paymentDetails: {
  id?: any;
  razorpay_payment_id?: string;
  razorpay_order_id?: string;
  [key: string]: any;
}) {
  const senderEmail = process.env.EMAIL_USER || 'rakeshgupta136a@gmail.com';
  
  if (!userEmail || !paymentDetails) {
    throw new Error('User email and payment details are required');
  }
  
  const mailOptions = {
    from: `Paribito <${senderEmail}>`,
    to: userEmail,
    subject: `Payment Confirmed • Paribito`,
    html: `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Payment Confirmation - Paribito</title>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8fafc; }
          .container { background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
          .header { background: linear-gradient(135deg, #10b981, #059669); padding: 30px; text-align: center; color: white; }
          .content { padding: 30px; }
          .footer { background: #1f2937; color: white; padding: 20px; text-align: center; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 24px;">💳 Payment Successful</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">Your payment has been processed</p>
          </div>
          
          <div class="content">
            <div style="text-align: center; margin-bottom: 30px;">
              <div style="background: #dcfce7; color: #166534; padding: 15px; border-radius: 50px; display: inline-block; margin-bottom: 15px;">
                <span style="font-size: 24px;">✅</span>
              </div>
              <h2 style="margin: 0; color: #1f2937;">Payment Confirmed!</h2>
              <p style="color: #6b7280;">Your transaction has been completed successfully.</p>
            </div>
            
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin-top: 0; color: #374151;">Transaction Details</h3>
              <p><strong>Payment ID:</strong> ${paymentDetails.razorpay_payment_id || paymentDetails.id || 'N/A'}</p>
              <p><strong>Order ID:</strong> ${paymentDetails.razorpay_order_id || 'N/A'}</p>
              <p><strong>Date:</strong> ${new Date().toLocaleDateString('en-IN')}</p>
              <p><strong>Status:</strong> <span style="color: #10b981; font-weight: bold;">Successful</span></p>
            </div>
            
            <div style="background: #eff6ff; padding: 20px; border-radius: 8px; text-align: center;">
              <h3 style="margin-top: 0; color: #1e40af;">📧 Order Confirmation</h3>
              <p style="margin: 0; color: #1e40af;">You'll receive a separate email with your order details and tracking information.</p>
            </div>
          </div>
          
          <div class="footer">
            <h4 style="margin: 0 0 10px 0;">🏆 Paribito</h4>
            <p style="margin: 0; font-size: 14px;">Thank you for your business!</p>
            <p style="margin: 5px 0 0 0; font-size: 12px; opacity: 0.8;">© 2025 Paribito. All rights reserved.</p>
          </div>
        </div>
      </body>
      </html>
    `,
    text: `Payment Confirmed!

Your payment has been processed successfully.

Payment ID: ${paymentDetails.razorpay_payment_id || paymentDetails.id || 'N/A'}
Order ID: ${paymentDetails.razorpay_order_id || 'N/A'}
Date: ${new Date().toLocaleDateString('en-IN')}
Status: Successful

You'll receive a separate email with your order details.

— Paribito Team`
  };
  
  try {
    const result = await transporter.sendMail(mailOptions);
    console.log('✅ Customer payment confirmation email sent successfully:', result.messageId);
    return result;
  } catch (error: any) {
    console.error('❌ Failed to send customer payment confirmation email:', error.message);
    throw error;
  }
}