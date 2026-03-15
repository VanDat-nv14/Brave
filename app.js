var express = require("express");
var app = express();
var path = require("path");

// Configure view engine
app.set("views", path.join(__dirname, "apps", "views"));
app.set("view engine", "ejs");

// Set static folder
app.use("/public", express.static(path.join(__dirname, "public")));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

var session = require("express-session");
// Configure Session
app.use(session({
    secret: 'brave-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 * 24 } // 1 day
}));

// Provide user to all views
app.use(function(req, res, next) {
    res.locals.user = req.session.user || null;
    next();
});

// Mount central router
app.use("/", require("./apps/controllers/index.js"));

// Export app for testing
module.exports = app;

// Start server only when run directly (node app.js)
if (require.main === module) {
    var server = app.listen(3000, function () {
        console.log("Server is running on port 3000");
    });
}
