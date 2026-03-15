var express = require("express");
var router = express.Router();
var User = require("../../model/user");
var Product = require("../../model/product");
var auth = require("../../middleware/auth");
var multer = require("multer");
var path = require("path");

// Set up storage engine for multer
var storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'public/images/')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path.extname(file.originalname)) // Append extension
    }
});
var upload = multer({ storage: storage });

// Apply requireAdmin middleware to all /admin routes
router.use(auth.requireAdmin);

router.get("/", function(req,res){
    var products = Product.getAll();
    res.render("admin/index", { products: products });
});

router.post("/add", upload.single('image'), function(req, res) {
    let filename = req.file ? req.file.filename : null;
    Product.add({
        name: req.body.name,
        category: req.body.category,
        price: parseFloat(req.body.price),
        description: req.body.description,
        tag: "",
        image: filename
    });
    res.redirect("/admin");
});

router.post("/delete/:id", function(req, res) {
    Product.delete(req.params.id);
    res.redirect("/admin");
});

router.post("/edit/:id", upload.single('image'), function(req, res) {
    let updateData = {
        name: req.body.name,
        category: req.body.category,
        price: parseFloat(req.body.price),
        description: req.body.description
    };
    
    // Only update image if a new file was uploaded
    if (req.file) {
        updateData.image = req.file.filename;
    }
    
    Product.update(req.params.id, updateData);
    res.redirect("/admin");
});

router.get("/user", function(req,res){
     res.render("admin/userManage");                                                                                                           
});

router.get("/getuserlist", function(req,res){
    var userList = new Array();
    for(var i = 0; i< 10;i++){
        var us = new User();
        us.id = (i+1);
        us.name = "name " + (i+1);
        userList.push(us);
    }
    res.json(userList);                                                                                                          
});

module.exports = router;
