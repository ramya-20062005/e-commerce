// Cart is stored client-side (in localStorage).
// This route is just a helper to validate cart items against real product data.

const express = require("express");
const { readDB } = require("../helpers/fileDB");

const router = express.Router();

// POST /api/cart/validate — validate cart items and return updated prices/stock
router.post("/validate", (req, res) => {
  const { items } = req.body; // [{ id, quantity }]

  if (!items || !Array.isArray(items)) {
    return res.status(400).json({ message: "Invalid cart data" });
  }

  const products = readDB("products");
  const validatedItems = [];
  let total = 0;

  for (const item of items) {
    const product = products.find((p) => p.id === item.id);

    if (!product) continue; // Skip deleted products

    const quantity = Math.min(item.quantity, product.stock); // Don't exceed stock
    const subtotal = quantity * product.price;
    total += subtotal;

    validatedItems.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      subtotal,
    });
  }

  res.json({ items: validatedItems, total: parseFloat(total.toFixed(2)) });
});

module.exports = router;
