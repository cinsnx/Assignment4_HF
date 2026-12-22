var express = require('express');
var router = express.Router();
const ProductModel = require("../model/ProductModel");
const authMiddleware = require('../middleware/AuthMiddleware');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Home' });
});

// products page
router.get('/products', authMiddleware, (req, res, next) => {
  ProductModel.find().then(data => {
    res.render('products', { title: 'Products', products: data });
  }).catch(err => {
    res.status(500).send("Database error");
  });
});

module.exports = router;
