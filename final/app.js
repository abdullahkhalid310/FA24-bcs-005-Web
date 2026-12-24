require('dotenv').config({ quiet: true });
const path = require('path');
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const connect = require('./db');

if (!process.env.SESSION_SECRET || !process.env.ADMIN_PASSWORD) {
  console.error('Set SESSION_SECRET and ADMIN_PASSWORD in .env');
  process.exit(1);
}

const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax' }
}));
app.use(flash());

app.use('/', require('./routes/shop'));
app.use('/admin', require('./routes/admin'));

// Unknown URLs
app.use((req, res) => res.status(404).render('message', { title: 'Page not found', text: 'The page you asked for does not exist.' }));

// Error handler (4 parameters), registered last
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).render('message', { title: 'Something went wrong', text: 'Please try again later.' });
});

const PORT = process.env.PORT || 3000;
connect().then(() => app.listen(PORT, () => console.log(`http://localhost:${PORT}`)));
