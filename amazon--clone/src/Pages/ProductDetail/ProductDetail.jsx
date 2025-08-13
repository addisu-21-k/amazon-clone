import React, { useEffect, useState } from 'react'
import Layout from '../../Components/Layout/Layout'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { productUrl } from '../../Api/endPoint';
import ProductCard from '../../Components/Product/ProductCard';
import Loader from  '../../Components/Loader/Loader'
function ProductDetail() {
  const [product,setProduct]=useState([])
  const {productId}=useParams();
  const [isLoding,setIsLoading]=useState(false);

  useEffect(()=>{
    setIsLoading(true);
   axios.get(`${productUrl}/products/${productId}`)
         .then((res)=>{
          setIsLoading(false);
          setProduct(res.data)
         }).catch((err) => {
          setIsLoading(true);
          console.log(err)});

  },[])
  return (
  <Layout>
    {isLoding?(<Loader/>):(<>
      <ProductCard product={product} flex={true} renderAdd={true}/>
        <h2>{product.description}</h2>
    </> 

  )}
          
  </Layout>
  )
}

export default ProductDetail
