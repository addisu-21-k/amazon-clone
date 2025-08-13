import React, { useEffect, useState } from 'react'
import Layout from '../../Components/Layout/Layout'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { productUrl } from '../../Api/endPoint'
import styles from '../../Components/Product/Product.module.css';
import ProductCard from '../../Components/Product/ProductCard'
import Loader from '../../Components/Loader/Loader'
function Result() {
    const {categoryName}=useParams()
     const [result,setResult]=useState([])
     const [isLoding,setIsLoading]=useState(false)
     useEffect(()=>{
        setIsLoading(true);
        axios.get(`${productUrl}/products/category/${categoryName}`)
        .then((res)=>{
            setIsLoading(false);
            setResult(res.data)
        }).catch((err) => {
          setIsLoading(false);
          console.log(err)});

     },[])
   

  return (
    <Layout>
        <div>
        <h1>{categoryName}</h1>
        <hr />
        <div className={styles.productGrid}>

            {
                isLoding ? (<Loader/>):
                ( result?.map((product)=>(
                    <ProductCard key={product.id}
                      product={product}
                      renderAdd={true}
                      />
                )))
               
            }
        </div>

        </div>
      
    </Layout>
  )
}

export default Result
