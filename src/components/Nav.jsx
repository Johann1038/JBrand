import { useCart } from '../context/CartContext';
import styles from './Nav.module.css';

export default function Nav() {
  const { cartCount, setCartOpen } = useCart();

  return (
    <nav className={styles.nav}>
      <a href="#hero" className={styles.logo}>JBRAND</a>

      <ul className={styles.links}>
        <li><a href="#shop">Shop</a></li>
        <li><a href="#categories">Categories</a></li>
        <li><a href="#about">About</a></li>
      </ul>

      <button className={styles.cartBtn} onClick={() => setCartOpen(true)}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
          <line x1="3" y1="6" x2="21" y2="6"/>
          <path d="M16 10a4 4 0 01-8 0"/>
        </svg>
        {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
      </button>
    </nav>
  );
}
