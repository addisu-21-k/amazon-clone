import React, { useContext } from 'react'
import Layout from '../../Components/Layout/Layout'
import { DataContext } from '../../DataProvider/DataProvider'
import CurrencyFormat from '../../Components/CurrencyFormat/CurrencyFormat'
import { Link } from 'react-router-dom'
import ProductCard from '../../Components/Product/ProductCard';
import style from './Cart.module.css';
import {Type} from '../../Utility/action.type'
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
function Cart() {

  const [state,dispatch]=useContext(DataContext);
  const {basket,user}=state;
  const total = basket.reduce((prevAmount, item) => { 
    return item.price * item.amount + prevAmount;
}, 0);


const increment=(item)=>{
  dispatch({
    type:Type.ADD_TO_BASKET,
    item
  })
}
 const decrement=(id)=> {
    dispatch({
      type:Type.REMOVE_FROM_CART,
      id
    })
 }

          

return (
  <Layout>
    <section className={style.cart_container}>
      <div className={style.cart_items}>
        <h2>Hello</h2>
        <h3>Your Shopping Cart</h3>
        <hr />
        {basket.length === 0 ? (
          <p>Opps! No item in your cart</p>
        ) : (
          basket.map((item, i) => {
  return <section>
<ProductCard product={item} flex={true} key={i} renderAdd={false} />
           <div>
            <button onClick={()=>increment(item)}><KeyboardArrowUpIcon/></button>
                <span>{item.amount}</span>
            <button onClick={()=>decrement(item.id)}><KeyboardArrowDownIcon/></button>
            
            </div>
       </section>
          }
            
          )
        )}
      </div>

      {basket.length !== 0 && (
        <div className={style.cart_subtotal}>
          <p>Subtotal ({basket.length} items)</p>
          <CurrencyFormat amount={total} />
          <span>
            <input type="checkbox" />
            <small>This order contains a gift</small>
          </span>
          <Link to="/payments">Continue to checkout</Link>
        </div>
      )}
    </section>
  </Layout>
);

}

export default Cart
