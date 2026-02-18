import React from "react";
import axios from "axios";
import "../styles/Bill.css";

const Bill = ({ cart }) => {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const placeOrder = async () => {
    try {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        alert("Please login first");
        return;
      }

      const orderData = {
        user: userId,
        products: cart.map((item) => ({
          product: item._id, // IMPORTANT: product id
          quantity: 1,
        })),
        totalPrice: total,
      };

      const res = await axios.post(
        "http://localhost:5000/api/orders",
        orderData,
      );

      alert("Order Placed Successfully!");
      console.log(res.data);
    } catch (error) {
      console.log(error);
      alert("Order Failed");
    }
  };

  return (
    <div className="bill-container">
      <h2>Billing Summary</h2>

      {cart.map((item, index) => (
        <div key={index} className="bill-item">
          <span>{item.name}</span>
          <span>₹{item.price}</span>
        </div>
      ))}

      <hr />

      <h3>Total Amount: ₹{Math.floor(total)}</h3>

      <button onClick={placeOrder}>Confirm Payment</button>
    </div>
  );
};

export default Bill;
