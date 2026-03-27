import { useState, useEffect } from 'react';
import { PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js';
import { useCart } from '../context/CartContext';
import styles from './CheckoutModal.module.css';

const GATEWAY_URL = 'https://payment-w1qr.onrender.com';
// ⚙️ Paste your gateway X-API-Key from Render environment variables
const GATEWAY_API_KEY = 'prod-secret-abc123';

export default function CheckoutModal() {
  const { cart, cartTotal, checkoutOpen, setCheckoutOpen, clearCart } = useCart();
  const [{ isPending }] = usePayPalScriptReducer();
  const [status, setStatus] = useState(null);
  const [orderId, setOrderId] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!checkoutOpen) {
      setStatus(null);
      setOrderId('');
      setErrorMsg('');
    }
  }, [checkoutOpen]);

  const close = () => setCheckoutOpen(false);

  const createOrder = async () => {
    const res = await fetch(`${GATEWAY_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': GATEWAY_API_KEY,
      },
      body: JSON.stringify({
        amount: cartTotal.toFixed(2),
        currency: 'USD',
        items: cart.map(i => ({
          name: i.name,
          quantity: i.qty,
          price: i.price.toFixed(2),
        })),
      }),
    });
    const data = await res.json();
    console.log('createOrder response:', data);
    if (!res.ok) throw new Error(data.error || 'Failed to create order');
    return data.id;
  };

  const onApprove = async (data) => {
    const res = await fetch(`${GATEWAY_URL}/orders/${data.orderID}/capture`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': GATEWAY_API_KEY,
      },
    });
    const result = await res.json();
    console.log('capture response:', result);
    if (!res.ok) throw new Error(result.error || 'Failed to capture');
    setOrderId(data.orderID);
    setStatus('success');
    clearCart();
  };

  const onError = (err) => {
    console.error('PayPal error:', err);
    setErrorMsg(err?.message || 'Unknown error');
    setStatus('error');
  };

  if (!checkoutOpen) return null;

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && close()}>
      <div className={styles.modal}>
        <button className={styles.close} onClick={close}>&times;</button>
        <h3 className={styles.title}>Checkout</h3>

        <div className={styles.summary}>
          {cart.map(i => (
            <div key={i.id} className={styles.line}>
              <span>{i.name} × {i.qty}</span>
              <span>${(i.price * i.qty).toFixed(2)}</span>
            </div>
          ))}
          <div className={`${styles.line} ${styles.totalLine}`}>
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>

        {status === 'success' ? (
          <div className={styles.success}>
            ✅ Payment successful! Thank you for your order.
            <br />
            <small>Order ID: {orderId}</small>
          </div>
        ) : status === 'error' ? (
          <div className={styles.error}>
            ❌ Payment failed. Please try again.
            {errorMsg && <><br/><small style={{opacity:.7}}>{errorMsg}</small></>}
          </div>
        ) : (
          <div className={styles.paypalSection}>
            <p className={styles.secureNote}>Secure payment via PayPal</p>
            {isPending && <p className={styles.loading}>Loading PayPal...</p>}
            <PayPalButtons
              style={{ layout: 'vertical', color: 'gold', shape: 'rect', label: 'pay', height: 48 }}
              createOrder={createOrder}
              onApprove={onApprove}
              onError={onError}
              onCancel={() => {}}
            />
          </div>
        )}
      </div>
    </div>
  );
}
