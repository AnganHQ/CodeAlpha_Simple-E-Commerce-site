const express = require('express');
const path = require('path');
const session = require('express-session');
const bcrypt = require('bcrypt');
const jsonwebtoken = require('jsonwebtoken');
const productModel = require('./models/product');

const app = express();

app.set('view engine', 'ejs');
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: "secretkey",
  resave: false,
  saveUninitialized: false
}));

app.get('/', function (req, res) {
  res.render('Home');
});

app.get('/products', async function (req, res) {
  let products = await productModel.find({});
  res.render('product', { products });
});

app.post("/add-cart/:id", async function (req, res){

  let product = await productModel.findById(req.params.id);

  if (!req.session.cart) {
    req.session.cart = [];
  }
  
  req.session.cart.push(product);

  res.redirect('/cart');
});

app.get('/cart', function (req, res) {

  let cart = req.session.cart || [];
  res.render('cart', { cart });
});

app.get('/remove/:index', function (req, res){

  if(req.session.cart){
    req.session.cart.splice(req.params.index, 1);
  }
  res.redirect('/cart');
});

app.get('/checkout', function(req, res){

  res.render('checkout');
});

app.post('/place-order', function(req, res){

  req.session.cart = [];
  res.send("Order Placed Successfully!");
})

app.listen(3000);