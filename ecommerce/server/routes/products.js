const express = require("express");
const { v4: uuidv4 } = require("uuid");
const { readDB, writeDB } = require("../helpers/fileDB");
const { authMiddleware } = require("../middleware/auth");

const router = express.Router();

// GET /api/products — get all products (with optional search & category filter)
router.get("/", (req, res) => {
  let products = readDB("products");

  const { search, category } = req.query;

  if (search) {
    products = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (category) {
    products = products.filter((p) => p.category === category);
  }

  res.json(products);
});

// GET /api/products/:id — get a single product
router.get("/:id", (req, res) => {
  const products = readDB("products");
  const product = products.find((p) => p.id === req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

// POST /api/products — add a new product (protected)
router.post("/", authMiddleware, (req, res) => {
  const { name, price, category, image, description, stock } = req.body;

  if (!name || !price || !category) {
    return res.status(400).json({ message: "Name, price, and category are required" });
  }

  const products = readDB("products");

  const newProduct = {
    id: uuidv4(),
    name,
    price: parseFloat(price),
    category,
    image: image || "https://via.placeholder.com/400",
    description: description || "",
    stock: parseInt(stock) || 0,
  };

  products.push(newProduct);
  writeDB("products", products);

  res.status(201).json(newProduct);
});

// PUT /api/products/:id — update a product (protected)
router.put("/:id", authMiddleware, (req, res) => {
  const products = readDB("products");
  const index = products.findIndex((p) => p.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  products[index] = { ...products[index], ...req.body };
  writeDB("products", products);

  res.json(products[index]);
});

// DELETE /api/products/:id — delete a product (protected)
router.delete("/:id", authMiddleware, (req, res) => {
  let products = readDB("products");
  const exists = products.find((p) => p.id === req.params.id);

  if (!exists) {
    return res.status(404).json({ message: "Product not found" });
  }

  products = products.filter((p) => p.id !== req.params.id);
  writeDB("products", products);

  res.json({ message: "Product deleted" });
});

module.exports = router;
