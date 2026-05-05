const express = require("express");
const { v4: uuidv4 } = require("uuid");
const { readDB, writeDB } = require("../helpers/fileDB");
const { authMiddleware } = require("../middleware/auth");

const router = express.Router();

// POST /api/orders — place an order (protected)
router.post("/", authMiddleware, (req, res) => {
  const { items, address } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  if (!address || !address.street || !address.city) {
    return res.status(400).json({ message: "Shipping address is required" });
  }

  const products = readDB("products");
  const orders = readDB("orders");

  let total = 0;
  const orderItems = [];

  for (const item of items) {
    const product = products.find((p) => p.id === item.id);
    if (!product) continue;

    if (product.stock < item.quantity) {
      return res.status(400).json({ message: `Not enough stock for ${product.name}` });
    }

    // Reduce stock
    product.stock -= item.quantity;
    const subtotal = item.quantity * product.price;
    total += subtotal;

    orderItems.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
      subtotal,
    });
  }

  // Save updated stock
  writeDB("products", products);

  const newOrder = {
    id: uuidv4(),
    userId: req.user.id,
    userName: req.user.name,
    items: orderItems,
    total: parseFloat(total.toFixed(2)),
    address,
    status: "Processing",
    createdAt: new Date().toISOString(),
  };

  orders.push(newOrder);
  writeDB("orders", orders);

  res.status(201).json({ message: "Order placed successfully!", order: newOrder });
});

// GET /api/orders/my — get current user's orders (protected)
router.get("/my", authMiddleware, (req, res) => {
  const orders = readDB("orders");
  const userOrders = orders.filter((o) => o.userId === req.user.id);
  res.json(userOrders.reverse()); // newest first
});

// GET /api/orders — get all orders (admin view, protected)
router.get("/", authMiddleware, (req, res) => {
  const orders = readDB("orders");
  res.json(orders.reverse());
});

module.exports = router;
