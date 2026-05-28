const User = require('../models/User');

const attachUser = async (req, res, next) => {
  try {
    if (!req.session.userId) {
      req.user = null;
      return next();
    }

    const user = await User.findById(req.session.userId).lean();
    req.user = user || null;
    next();
  } catch (error) {
    next(error);
  }
};

const requireAuth = (req, res, next) => {
  if (!req.user) {
    req.flash('error', 'Please sign in to continue.');
    return res.redirect('/login');
  }

  next();
};

const requireAdmin = (req, res, next) => {
  if (!req.user || req.user.role !== 'admin') {
    req.flash('error', 'Admin access required.');
    return res.redirect('/resources');
  }

  next();
};

module.exports = {
  attachUser,
  requireAuth,
  requireAdmin
};
