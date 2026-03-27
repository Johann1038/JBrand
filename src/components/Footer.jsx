import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.logo}>JBRAND</span>
      <p>&copy; 2026 JBrand. All rights reserved.</p>
    </footer>
  );
}
