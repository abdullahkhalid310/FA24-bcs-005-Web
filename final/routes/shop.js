const router = require('express').Router();
const Product = require('../models/Product');
const findProduct = require('../middleware/findProduct');
const { S, L } = require('../config');

const sorts = {
  newest: { createdAt: -1, _id: -1 },
  price_asc: { price: 1, _id: 1 },
  price_desc: { price: -1, _id: -1 }
};

router.get('/', async (req, res) => {
  const text = v => (typeof v === 'string' ? v : '');
  const q = text(req.query.q).trim();
  const category = text(req.query.category);
  const sort = Object.hasOwn(sorts, text(req.query.sort)) ? req.query.sort : 'newest';

  const filter = {};
  if (q) filter.name = { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $options: 'i' };
  if (category) filter.category = category;

  const [total, count, categories] = await Promise.all([
    Product.countDocuments(), Product.countDocuments(filter), Product.distinct('category')
  ]);
  const pages = Math.max(1, Math.ceil(count / S));
  let page = Number(req.query.page);
  page = Number.isInteger(page) && page > 0 ? Math.min(page, pages) : 1;

  const products = await Product.find(filter).sort(sorts[sort]).skip((page - 1) * S).limit(S);
  const link = n => '/?' + new URLSearchParams({ q, category, sort, page: n }) + '#products';

  res.render('index', { title: "Men's Training Clothing", products, total, count, categories, q, category, sort, page, pages, link, L });
});

router.get('/products/:id', findProduct, (req, res) => {
  res.render('product', { title: req.product.name, product: req.product });
});

module.exports = router;
