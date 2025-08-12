import React from 'react';
import Rating from '@mui/material/Rating';
import CurrencyFormat from '../CurrencyFormat/CurrencyFormat';
import styles from './Product.module.css';

function ProductCard({ product }) {
  const { title, price, image, rating } = product;

  return (
    <div className={styles.card}>
      <a href="#" className={styles.imageWrapper}>
        <img src={image} alt={title} className={styles.image} />
      </a>
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.rating}>
          <Rating value={rating.rate} precision={0.5} readOnly />
          <small className={styles.count}>({rating.count})</small>
        </div>
        <div className={styles.price}>
          <CurrencyFormat amount={price} />
        </div>
        <button className={styles.button}>Add to cart</button>
      </div>
    </div>
  );
}

export default ProductCard;
