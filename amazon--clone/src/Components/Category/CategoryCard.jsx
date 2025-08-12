import React from 'react';
import styles from './CategoryCard.module.css';

function CategoryCard({ title, name, image }) {
  return (
    <div className={styles.card}>
      <a href="">
        <span><h2>{title}</h2></span>
        <img src={image} alt={name} />
        <p>Shop now</p>
      </a>
    </div>
  );
}

export default CategoryCard;
