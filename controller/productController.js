const express = require("express");
const app = express();
const {
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../services/serviceProduct");

app.get("/products", async (req, res) => {
  try {
    const products = await getAllProducts();
    res.json({ products });
  } catch (err) {
    console.error("Error reading products:", err);
    res.status(500).json({ message: "Error reading products" });
  }
});

app.post("/products", async (req, res) => {
  const { name, price } = req.body;
  try {
    const products = await getAllProducts();
    const exists = products.some((p) => p.name === name);
    if (exists)
      return res.status(400).json({ message: "Product already exists" });

    const product = await addProduct({ name, price });

    if (req.headers.accept?.includes("text/html")) return res.redirect("/");
    res.status(201).json({ message: "Product added", product });
  } catch (err) {
    console.error("Error adding product:", err);
    res.status(500).json({ message: "Error adding product" });
  }
});

app.post("/products/:id/update", async (req, res) => {
  const { name, price } = req.body;
  try {
    const product = await updateProduct(req.params.id, { name, price });
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (req.headers.accept?.includes("text/html")) return res.redirect("/");
    res.json({ message: "Product updated", product });
  } catch (err) {
    console.error("Error updating product:", err);
    res.status(500).json({ message: "Error updating product" });
  }
});

app.post("/products/:id/delete", async (req, res) => {
  try {
    const success = await deleteProduct(req.params.id);
    if (!success) return res.status(404).json({ message: "Product not found" });

    if (req.headers.accept?.includes("text/html")) return res.redirect("/");
    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error("Error deleting product:", err);
    res.status(500).json({ message: "Error deleting product" });
  }
});

module.exports = app;
