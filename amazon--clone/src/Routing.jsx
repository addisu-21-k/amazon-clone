import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Landing from './Pages/Landing/Landing'
import Auth from './Pages/Auth/Auth'
import ProductDetail from './Pages/ProductDetail/ProductDetail'
import Payment from './Pages/Payment/Payment'
import Cart from './Pages/Cart/Cart'
import Orders from './Pages/Orders/Order'
import Result from './Pages/Result/Result'
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import ProtectedRoute from './Components/ProtectedRoute/ProtectedRoute'
const stripePromise = loadStripe('pk_test_51RJwDvIynJZKopozRaOtSIIPplzjKCntQyqnx5HjqxTxtXRzeu7kCwtSM1tZTbAJoQEJHMd4Kj4iz9ksKo33vc2t00ghLoeXgF');

function Routing() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Landing />} />
        <Route path='/auth' element={<Auth />} />

        <Route
          path='/payments'
          element={
            <ProtectedRoute msg={"you must login to pay"} 
                            redirect={"/payments"}>
                <Elements stripe={stripePromise}>
              <Payment />
            </Elements>
            </ProtectedRoute>
          
          }
        />

        <Route path='/orders' element={
          <ProtectedRoute msg={"you must login to access your order"} 
          redirect={"/orders"}>
          <Orders />
          </ProtectedRoute>
          } />
        <Route path='/category/:categoryName' element={<Result />} />
        <Route path='/product/:productId' element={<ProductDetail />} />
        <Route path='/cart' element={<Cart />} />
      </Routes>
    </Router>
  )
}

export default Routing
