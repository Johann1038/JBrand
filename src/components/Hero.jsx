import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.content}>
        <p className={styles.sub}>New Collection 2026</p>
        <h1 className={styles.title}>WEAR<br/>YOUR<br/>STORY</h1>
        <a href="#shop" className={styles.cta}>Shop Now</a>
      </div>
    </section>
  );
}
