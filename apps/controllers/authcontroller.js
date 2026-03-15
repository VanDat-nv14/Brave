var express = require("express");
var router = express.Router();
var User = require("../model/user");

router.get("/", function(req, res){
    res.render("customer/login", { error: null });
});

router.post("/", function(req, res){
    var email = req.body.email;
    var password = req.body.password;
    var user = User.authenticate(email, password);
    
    if (user) {
        req.session.user = user;
        if (user.role === 'admin') {
            res.redirect('/admin');
        } else {
            res.redirect('/home');
        }
    } else {
        res.render("customer/login", { error: "Email hoặc mật khẩu không đúng." });
    }
});

module.exports = router;
