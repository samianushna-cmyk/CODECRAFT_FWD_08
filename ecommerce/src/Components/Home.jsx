import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import "../styles/Home.css";

const Home = ({ addToCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="products">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          image={item.image}
          name={item.title}
          price={item.price}
          addToCart={addToCart}
        />
      ))}
    </div>
  );
};

export default Home;
