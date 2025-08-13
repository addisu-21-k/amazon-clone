import React from 'react'
import Carouseleffect from "../../Components/Carousel/Carouseleffect";
import Category from '../../Components/Category/Category'
import Layout from '../../Components/Layout/Layout'
import Product from '../../Components/Product/Product'
function Landing() {
  return (
    <Layout>
        <Carouseleffect/>
        <Category/>
        <Product/>
    </Layout>
  )
}

export default Landing
