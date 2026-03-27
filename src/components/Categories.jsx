import styles from './Categories.module.css';

const CATEGORIES = [
  { key: 'men',         label: 'Men',         bg: 'linear-gradient(145deg,#1e1e1e,#2a2a2a)' },
  { key: 'women',       label: 'Women',       bg: 'linear-gradient(145deg,#1a1a1e,#252530)' },
  { key: 'hoodies',     label: 'Hoodies',     bg: 'linear-gradient(145deg,#1e1a1a,#2a2020)' },
  { key: 'accessories', label: 'Accessories', bg: 'linear-gradient(145deg,#1a1e1a,#202a20)' },
];

export default function Categories({ onSelect }) {
  return (
    <section className={styles.section} id="categories">
      <h2 className={styles.title}>Categories</h2>
      <div className={styles.grid}>
        {CATEGORIES.map(cat => (
          <div
            key={cat.key}
            className={styles.card}
            onClick={() => onSelect(cat.key)}
          >
            <div className={styles.img} style={{ background: cat.bg }} />
            <span>{cat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
