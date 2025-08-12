import { useState } from 'react'
import './App.css'
import Header  from './Components/Header/Header'
import Carouseleffect from './Components/Carousel/Carouseleffect'
import Category from './Components/Category/Category'
import Product from './Components/Product/Product'
function App() {

  return (
    <>
   <Header/>
   <Carouseleffect/>
   <Category/>
   <Product/>
    </>
  )
}

export default App
