import React from 'react'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import Landing from './Pages/Landing/Landing'
import Signup from './Pages/Auth/Signup'
import ProductDetail from './Pages/ProductDetail/ProductDetail'
import Payment from './Pages/Payment/Payment'
import Cart from './Pages/Cart/Cart'
import Orders from './Pages/Orders/Order'
import Result from './Pages/Result/Result'
function Routing() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Landing/>}/>
        <Route path='/auth' element={<Signup/>}/>
        <Route path='/payment' element={<Payment/>}/>
        <Route path='/orders/' element={<Orders/>}/>
        <Route path='/category/:categoryName' element={<Result/>}/>
        <Route path='/product/:productId' element={<ProductDetail/>}/>
        <Route path='/cart' element={<Cart/>}/>
      </Routes>
    </Router>
  )
}

export default Routing
