import React, { useContext, useEffect, useState } from "react";
import { db } from "../../Utility/firebase";
import { doc, collection, orderBy, onSnapshot, query } from "firebase/firestore";
import style from "./Order.module.css";
import Layout from "../../Components/Layout/Layout";
import { DataContext } from "../../DataProvider/DataProvider.jsx";
import ProductCard from '../../Components/Product/ProductCard'
function Order() {
  const [{ user }, dispatch] = useContext(DataContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (user) {
      // Reference: users/{uid}/orders
      const ordersRef = collection(db, "users", user.uid, "orders");

      // Create query with ordering
      const q = query(ordersRef, orderBy("created", "desc"));

      // Real-time listener
      const unsubscribe = onSnapshot(q, (snapshot) => {
        const ordersData = snapshot.docs.map((doc) => ({
          id: doc.id,
          data:doc.data(),
        }));
       
        setOrders(ordersData);
      });

      // Cleanup on unmount
      return () => unsubscribe();
    }
  }, [user]);
console.log(orders)
  return (
    <Layout>
      <section className={style.container}>
        <div className={style.order_conatiner}>
          <h1>Your Orders List</h1>
          { 
            orders?.length===0?
            (<p>Opps! you don't have order yet</p>)
             :
             (  <div>
              {orders?.map((order,i) => (
                <div key={i}>
                <p key={order.id}>Order Id:{order.id}</p>
                <hr />
                {
                  order?.data?.basket?.map((orderItems)=>{
                    return(
                      <ProductCard product={orderItems} renderAdd={false} key={orderItems.id} />
                    )
                  })
                }
                </div>
              ))}
            </div>)
          }
        
        </div>
      </section>
    </Layout>
  );
}

export default Order;
