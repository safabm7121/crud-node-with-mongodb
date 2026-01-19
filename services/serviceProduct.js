const Product = require("../DAO/Product.js");

async function getAllProducts() {
  return await Product.find();
  
}

async function getProductById(id) {
  return await Product.findById(id);
}

async function addProduct({ name, price }) {
  const product = new Product({ name, price });
  return await product.save();
}

async function updateProduct(id, { name, price }) {
  const product = await Product.findById(id);
  if (!product) return null;

  product.name = name;
  product.price = price;
  return await product.save();
}

async function deleteProduct(id) {
  const result = await Product.findByIdAndDelete(id);
  return !!result;
}

module.exports = {
  getAllProducts,
  getProductById,
  addProduct,
  updateProduct,
  deleteProduct,
};
