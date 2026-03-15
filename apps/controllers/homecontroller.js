var express = require("express");
var router = express.Router();
var Product = require("../model/product");

router.get("/", function(req,res){
    var products = Product.getAll().slice(0, 3); // Get top 3 for home page
    res.render("customer/index", { products: products });
});
module.exports = router;
