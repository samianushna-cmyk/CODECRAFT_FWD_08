const express = require("express");
const router = express.Router();
const Cart = require("../models/Cart");

// Create cart
router.post("/", async (req, res) => {
  try {
    const cart = new Cart(req.body);
    await cart.save();
    res.json(cart);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

// Get all carts
router.get("/", async (req, res) => {
  try {
    const carts = await Cart.find()
      .populate("user")
      .populate("products.product");
    res.json(carts);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
