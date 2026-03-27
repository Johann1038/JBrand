import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className={styles.card}>
      <div className={styles.imgWrap}>
        <div className={styles.imgInner}>{product.emoji}</div>
        {product.badge && <span className={styles.badge}>{product.badge}</span>}
      </div>
      <div className={styles.info}>
        <div className={styles.category}>{product.category}</div>
        <div className={styles.name}>{product.name}</div>
        <div className={styles.footer}>
          <span className={styles.price}>${product.price.toFixed(2)}</span>
          <button
            className={styles.addBtn}
            onClick={() => addToCart(product)}
            aria-label="Add to cart"
          >+</button>
        </div>
      </div>
    </div>
  );
}
