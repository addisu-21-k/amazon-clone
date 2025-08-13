import React, { useContext } from 'react';
import Rating from '@mui/material/Rating';
import CurrencyFormat from '../CurrencyFormat/CurrencyFormat';
import styles from './Product.module.css';
import { Link } from 'react-router-dom';
import {Type} from '../../Utility/action.type'
import { DataContext } from '../../DataProvider/DataProvider';
function ProductCard({ product ,flex,renderAdd}) {
  const {id, title, price, image, rating ,description} = product;
   const [state,dispatch] =useContext(DataContext);

   //console.log(state)
   const addToCart=()=>{
    dispatch({
      type:Type.ADD_TO_BASKET,
      item:{
        image,title,id,rating,price,description
      }
    })
   }

  return (
    <div className={`${styles.card} ${flex? styles.product_flexed:''}`}   >
      <Link to={`/product/${id}`} className={styles.imageWrapper}>
        <img src={image} alt={title} className={styles.image} />
      </Link>
      <div className={styles.content}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.rating}>
          <Rating value={rating?.rate} precision={0.5} readOnly />
          <small className={styles.count}>({rating?.count})</small>
        </div>
        <div className={styles.price}>
          <CurrencyFormat amount={price} />
        </div>
        {
          renderAdd && <button className={styles.button} onClick={addToCart}>Add to cart</button>
        }
        
      </div>
    </div>
  );
}

export default ProductCard;
