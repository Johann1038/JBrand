import styles from './About.module.css';

export default function About() {
  return (
    <section className={styles.section} id="about">
      <div className={styles.content}>
        <h2 className={styles.title}>About JBrand</h2>
        <p>
          JBrand is built for those who express themselves through what they wear.
          Every piece is crafted with intention — quality fabrics, clean cuts, and
          a distinct edge that sets you apart.
        </p>
      </div>
    </section>
  );
}
