require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');
const connect = require('./db');
const Product = require('./models/Product');
const { P } = require('./config');

// name, price, category, image number, stock, description
const data = [
  ['Conditioning Club Washed Tank', 35, 'Tops', 1, 25, 'Oversized washed tank in Haze Pink for training.'],
  ['Conditioning Club Half Tight Black', 50, 'Bottoms', 2, 14, 'Body fit half tight in black.'],
  ['Conditioning Club Half Tight Blue', 50, 'Bottoms', 3, 3, 'Body fit half tight in Heavy Blue.'],
  ['Conditioning Club Washed T-Shirt', 45, 'Tops', 4, 18, 'Oversized washed tee in grey.'],
  ['Conditioning Club Long Sleeve', 50, 'Tops', 5, 0, 'Oversized long sleeve in Strong Pink.'],
  ['Everyday Training Hoodie', 60, 'Hoodies', 6, 12, 'Regular fit blue hoodie for warm-ups and rest days.'],
  ['Rest Day Training Joggers', 55, 'Bottoms', 7, 6, 'Slim fit joggers in Sand.'],
  ['Performance Training Top', 40, 'Tops', 8, 30, 'Regular fit charcoal training top.']
].map(([name, price, category, n, stock, description]) =>
  ({ name, price, category, stock, description, image: `/images/product${n}.webp` }));

(async () => {
  await connect();
  try {
    await Product.deleteMany({});
    await Product.insertMany(data.slice(0, P));
    console.log(`Seeded ${await Product.countDocuments()} products`);
  } catch (err) {
    console.error('Seeding failed:', err.message);
    process.exitCode = 1;
  }
  await mongoose.disconnect();
})();
