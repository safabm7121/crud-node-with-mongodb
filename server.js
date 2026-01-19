const express = require("express");
const cors = require("cors");
const path = require("node:path");
const productController = require("./controller/productController");
const { getAllProducts } = require("./services/serviceProduct");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();
const port = 3000;

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/static", express.static(path.join(__dirname, "node_modules")));
app.use("/api", productController);

app.get("/", async (req, res) => {
  try {
    const products = await getAllProducts();
    res.render("index", { title: "voidstone", products });
  } catch (err) {
    console.error("Failed to load products:", err);
    res.status(500).send("Error loading products");
  }
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
