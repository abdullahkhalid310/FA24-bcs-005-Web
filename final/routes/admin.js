const router = require('express').Router();
const Product = require('../models/Product');
const requireAdmin = require('../middleware/requireAdmin');
const findProduct = require('../middleware/findProduct');

router.get('/login', (req, res) => {
  res.locals.showLogout = req.session.isAdmin;
  res.render('admin/login', { title: 'Admin login', error: req.flash('error')[0] });
});

router.post('/login', (req, res, next) => {
  if (req.body?.password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).render('admin/login', { title: 'Admin login', error: 'Incorrect password' });
  }
  req.session.regenerate(err => {
    if (err) return next(err);
    req.session.isAdmin = true;
    res.redirect('/admin/products');
  });
});

// Every route below needs a logged-in admin
router.use(requireAdmin, (req, res, next) => {
  res.locals.showLogout = true;
  next();
});

router.post('/logout', (req, res, next) => {
  req.session.destroy(err => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/admin/login');
  });
});

router.get('/', (req, res) => res.redirect('/admin/products'));

router.get('/products', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.render('admin/list', { title: 'Admin products', products, success: req.flash('success')[0] });
});

const form = (res, values, id, errors = [], status = 200) =>
  res.status(status).render('admin/form', {
    title: id ? 'Edit product' : 'New product',
    values, errors, categories: Product.categories,
    action: id ? `/admin/products/${id}` : '/admin/products'
  });

// Only accept the schema fields; blank stock falls back to the default of 10
function fields(body = {}) {
  const { name, price, category, image, description, stock } = body;
  return { name, price, category, image, description, stock: stock === '' ? 10 : stock };
}

async function failed(err, req, res, next, id) {
  if (err.name !== 'ValidationError' && err.name !== 'CastError') return next(err);
  // An update can stop at the first bad number, so re-validate to list every message
  const invalid = await new Product(fields(req.body)).validate().then(() => null, e => e);
  const errors = Object.values((invalid || err).errors || {}).map(e => e.message);
  if (!errors.length) errors.push('Invalid value for ' + err.path);
  form(res, req.body || {}, id, errors, 422);
}

router.get('/products/new', (req, res) => form(res, { stock: 10 }));

router.post('/products', async (req, res, next) => {
  try {
    await Product.create(fields(req.body));
    req.flash('success', 'Product created');
    res.redirect('/admin/products');
  } catch (err) {
    failed(err, req, res, next);
  }
});

router.get('/products/:id/edit', findProduct, (req, res) => form(res, req.product, req.product.id));

router.post('/products/:id', findProduct, async (req, res, next) => {
  try {
    await Product.findByIdAndUpdate(req.product.id, fields(req.body), { runValidators: true });
    req.flash('success', 'Product updated');
    res.redirect('/admin/products');
  } catch (err) {
    failed(err, req, res, next, req.product.id);
  }
});

router.post('/products/:id/delete', findProduct, async (req, res) => {
  await req.product.deleteOne();
  req.flash('success', 'Product deleted');
  res.redirect('/admin/products');
});

module.exports = router;
