import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from './ProductCard';
import styles from './Product.module.css';
import Loader from '../Loader/Loader'

function Product() {
  const [products, setProducts] = useState([]);
   const [isLoding,setIsLoading]=useState(false)
  useEffect(() => {
    setIsLoading(true)
    axios.get('https://fakestoreapi.com/products')
      .then((res) => {
        setProducts(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        setIsLoading(false);
        console.log(err)});
  }, []);

  return (

    <>
    {
  isLoding ? (<Loader/>):
  (<div className={styles.productGrid}>
  
  {
  products?.map((singleProduct) => (
  <ProductCard product={singleProduct} renderAdd={true} key={singleProduct.id} />
))
}
</div>)
    }
  
    </>
  
  );
}

export default Product;
