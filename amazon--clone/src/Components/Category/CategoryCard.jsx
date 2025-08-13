import React from 'react';
import styles from './CategoryCard.module.css';
import { Link } from 'react-router-dom';
function CategoryCard({ title, name, image }) {
  return (
    <div className={styles.card}>
      <Link to={`/category/${name}`}>
        <span><h2>{title}</h2></span>
        <img src={image} alt={name} />
        <p>Shop now</p>
      </Link>
    </div>
  );
}

export default CategoryCard;
