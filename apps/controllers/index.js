var express = require("express");
var router = express.Router();

router.use("/login", require(__dirname + "/authcontroller"));
router.use("/home", require(__dirname + "/homecontroller"));
router.use("/product", require(__dirname + "/productcontroller"));
router.use("/admin", require(__dirname + "/admin/admincontroller"));

router.get("/logout", function(req, res) {
    if (req.session) {
        req.session.destroy();
    }
    res.redirect("/login");
});

router.get("/", function(req,res){
    res.redirect("/home");
});

module.exports = router;
