import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Cart from "./Components/Cart";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Bill from "./Components/Bill";

function App() {
  const [cart, setCart] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Keep login after refresh
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setIsLoggedIn(true);
  }, []);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  return (
    <Router>
      <Navbar cartCount={cart.length} />

      <Routes>
        {/* Home Page (default page) */}
        <Route path="/" element={<Home addToCart={addToCart} />} />

        {/* Login */}
        <Route
          path="/login"
          element={<Login setIsLoggedIn={setIsLoggedIn} />}
        />

        {/* Signup */}
        <Route
          path="/signup"
          element={<Signup setIsLoggedIn={setIsLoggedIn} />}
        />

        {/* Protected Cart */}
        <Route
          path="/cart"
          element={
            isLoggedIn ? (
              <Cart cart={cart} removeFromCart={removeFromCart} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* Protected Bill */}
        <Route
          path="/bill"
          element={isLoggedIn ? <Bill cart={cart} /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
}

export default App;
