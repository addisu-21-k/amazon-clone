import React, { useContext } from 'react'
import Layout from '../../Components/Layout/Layout'
import { DataContext } from '../../DataProvider/DataProvider'
import CurrencyFormat from '../../Components/CurrencyFormat/CurrencyFormat'
import { Link } from 'react-router-dom'
import ProductCard from '../../Components/Product/ProductCard';
import style from './Cart.module.css';
function Cart() {

  const [{basket,user},dispatch]=useContext(DataContext);
  const total = basket.reduce((amount, item) => amount + item.price, 0);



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
          basket.map((item, i) => (
            <ProductCard product={item} flex={true} key={i} renderAdd={false} />
          ))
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
