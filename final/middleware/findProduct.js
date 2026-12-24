const mongoose = require('mongoose');
const Product = require('../models/Product');

// Loads req.product, or shows the 404 page for an invalid or unknown ID
module.exports = async function findProduct(req, res, next) {
  const { id } = req.params;
  const product = mongoose.isValidObjectId(id) ? await Product.findById(id) : null;
  if (!product) return res.status(404).render('message', { title: 'Product not found', text: 'This product does not exist or was removed.' });
  req.product = product;
  next();
};
