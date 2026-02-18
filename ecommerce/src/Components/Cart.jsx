import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Cart.css";

const Cart = ({ cart, removeFromCart }) => {
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          <img src={item.image} alt={item.name} />
          <div>
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
          </div>
          <button onClick={() => removeFromCart(index)}>Remove</button>
        </div>
      ))}

      <h3>Total: ₹{Math.floor(total)}</h3>

      <button onClick={() => navigate("/bill")}>Proceed</button>
    </div>
  );
};

export default Cart;
