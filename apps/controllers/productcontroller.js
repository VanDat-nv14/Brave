var express = require("express");
var router = express.Router();
var Product = require("../model/product");

router.get("/", function(req, res){
    var products = Product.getAll();
    res.render("customer/cart", { products: products });
});
module.exports = router;
