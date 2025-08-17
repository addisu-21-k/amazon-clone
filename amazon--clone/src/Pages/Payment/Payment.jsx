import React, { useContext, useState } from 'react'
import Layout from '../../Components/Layout/Layout'
import { DataContext } from '../../DataProvider/DataProvider'
import ProductCard from '../../Components/Product/ProductCard';
import styles from './Payment.module.css';
import {useElements, useStripe,CardElement} from '@stripe/react-stripe-js';
import CurrencyFormat from '../../Components/CurrencyFormat/CurrencyFormat';
import {axiosInstance} from '../../Api/axios'
import {ClipLoader} from 'react-spinners'
import { db } from "../../Utility/firebase";
import { doc, setDoc, collection } from "firebase/firestore";
import { useNavigate } from 'react-router-dom';
import { Type } from '../../Utility/action.type';
function Payment() {
   const [{user,basket},dispatch]=useContext(DataContext);
   const [processing,setProcessing]=useState(false);
   const totalItem=basket?.reduce((sum,item)=>{
      return item.amount + sum
    },0);
    const totalPrice = basket.reduce((prevAmount, item) => { 
      return item.price * item.amount + prevAmount;
  }, 0);
  
    const [cardError,setcardError]=useState(null)
    const stripe=useStripe();
    const elements=useElements();
    const navigate=useNavigate();
    const handleChange=(e)=>{
       e?.error?.message? setcardError(e?.error?.message):setcardError("")
    }
    const handlePayment= async(e)=>{
      setProcessing(true)
      e.preventDefault();
      try{
         //step 1: backend || functions---> contact to the client secret
     const response=await axiosInstance({
      method:"POST",
      url: `/payment/create?total=${totalPrice}`,
     })    
  const clientSecret=response.data?.clientSecret
      //step 2:client side (react side confirmation)
   const {paymentIntent}=await stripe.confirmCardPayment(
      clientSecret,
      {
         payment_method:{
       card:elements.getElement(CardElement)
      }
   }
   )

   console.log(paymentIntent)
   //step 3:after confirmation -->order firestore database save ,clear basket
  
   await setDoc(
    doc(
      collection(doc(collection(db, "users"), user.uid), "orders"),
      paymentIntent.id
    ),
    {
      basket: basket,
      amount: paymentIntent.amount,
      created: paymentIntent.created,
    }
  );
  
   setProcessing(false)
   navigate("/orders" ,{state:{msg:"you have placed new order"}});
   //clear basket
   dispatch({
    type:Type.EMPTY_BASKET
   })
        }catch(error){
             console.log(error);
             setProcessing(false)
      }
    

 
     
     }
  return (
     
   <Layout>
  <div className={styles.payment}>
    <div className={styles.checkoutSummary}>Checkout {totalItem} items</div>

    <section className={styles.paymentSection}>

      {/* Address */}
      <div className={styles.paymentRow}>
        <h3>Delivery Address</h3>
        <div className={styles.address}>
          <div>{user?.email}</div>
          <div>123 Arat kilo</div>
          <div>Addis Abeba</div>
        </div>
      </div>

      {/* Products */}
      <div className={styles.paymentRow}>
        <h3>Review items and delivery</h3>
        <div className={styles.products}>
          {basket?.map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </div>

      {/* Payment */}
      <div className={styles.paymentRow}>
        <h3>Payment Methods</h3>
        <form className={styles.paymentForm} onSubmit={handlePayment}>
          {cardError && <small className={styles.error}>{cardError}</small>}
          <div className={styles.cardElement}>
            <CardElement onChange={handleChange} />
          </div>

          <div className={styles.totalRow}>
            <p>Total price</p>
            <CurrencyFormat amount={totalPrice} />
          </div>

          <button className={styles.payButton} type="submit">
            {
              processing? (<>
              <ClipLoader/><span>please wait...</span>
              </>):"Pay Now"
          }</button>
        </form>
      </div>
    </section>
  </div>
</Layout>
  )
}

export default Payment
