import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/ProductCard.css";

const ProductCard = ({ image, name, price, addToCart }) => {
  const navigate = useNavigate();

  const handleAdd = () => {
    addToCart({ image, name, price });
    navigate("/login");
  };

  return (
    <div className="card">
      <img src={image} alt={name} />
      <h3>{name}</h3>
      <p>₹{Math.floor(price)}</p>
      <button onClick={handleAdd}>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
