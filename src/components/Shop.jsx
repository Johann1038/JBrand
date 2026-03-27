import { useState } from 'react';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import styles from './Shop.module.css';

const FILTERS = ['all', 'men', 'women', 'hoodies', 'accessories'];

export default function Shop({ activeFilter, onFilterChange }) {
  const filtered = activeFilter === 'all'
    ? products
    : products.filter(p => p.category === activeFilter);

  return (
    <section className={styles.section} id="shop">
      <div className={styles.header}>
        <h2 className={styles.title}>All Products</h2>
        <div className={styles.filters}>
          {FILTERS.map(f => (
            <button
              key={f}
              className={`${styles.filterBtn} ${activeFilter === f ? styles.active : ''}`}
              onClick={() => onFilterChange(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.grid}>
        {filtered.map(p => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
