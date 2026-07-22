import React from "react";
import { useState,useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Orders = () => {
  const [allOrders,setAllOrders]=useState([]);
  useEffect(()=>{
    axios.get("http://localhost:3002/allOrders").then((res)=>{
      setAllOrders(res.data);
    });
  },[]);
 return (
    <div className="orders">
      {allOrders.length === 0 ? (
        <div className="no-orders">
          <p>You haven't placed any orders today</p>
          <Link to={"/"} className="btn">
            Get started
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          <h2>Your Orders</h2>
          <ul>
            {allOrders.map((order, index) => (
              <li key={index}>
                <strong>{order.name}</strong> - {order.qty} Qty @ ₹{order.price} ({order.mode})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Orders;