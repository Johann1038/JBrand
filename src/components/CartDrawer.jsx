import { useCart } from '../context/CartContext';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const {
    cart, cartTotal, cartOpen,
    setCartOpen, setCheckoutOpen,
    removeFromCart, changeQty,
  } = useCart();

  const close = () => setCartOpen(false);

  const handleCheckout = () => {
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  return (
    <>
      <div
        className={`${styles.overlay} ${cartOpen ? styles.open : ''}`}
        onClick={close}
      />
      <div className={`${styles.drawer} ${cartOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <h3>Your Cart</h3>
          <button className={styles.closeBtn} onClick={close}>&times;</button>
        </div>

        <div className={styles.items}>
          {cart.length === 0 ? (
            <p className={styles.empty}>Your cart is empty.</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className={styles.item}>
                <div className={styles.itemImg}>{item.emoji}</div>
                <div className={styles.itemInfo}>
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemPrice}>${(item.price * item.qty).toFixed(2)}</div>
                  <div className={styles.controls}>
                    <button className={styles.qtyBtn} onClick={() => changeQty(item.id, -1)}>−</button>
                    <span className={styles.qtyVal}>{item.qty}</span>
                    <button className={styles.qtyBtn} onClick={() => changeQty(item.id, 1)}>+</button>
                    <button className={styles.removeBtn} onClick={() => removeFromCart(item.id)}>×</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className={styles.footer}>
          <div className={styles.total}>
            <span>Total</span>
            <span className={styles.totalAmt}>${cartTotal.toFixed(2)}</span>
          </div>
          <button
            className={styles.checkoutBtn}
            onClick={handleCheckout}
            disabled={cart.length === 0}
          >
            Checkout
          </button>
        </div>
      </div>
    </>
  );
}
