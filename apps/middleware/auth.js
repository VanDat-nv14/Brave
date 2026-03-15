module.exports = {
    requireLogin: function(req, res, next) {
        if (req.session && req.session.user) {
            return next();
        } else {
            return res.redirect('/login');
        }
    },
    requireAdmin: function(req, res, next) {
        if (req.session && req.session.user) {
            if (req.session.user.role === 'admin') {
                return next();
            } else {
                return res.redirect('/home');
            }
        } else {
            return res.redirect('/login');
        }
    }
};
