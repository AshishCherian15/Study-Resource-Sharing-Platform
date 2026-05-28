const User = require('../models/User');

const renderSignup = (req, res) => {
  res.render('auth/signup', { title: 'Create Account' });
};

const signup = async (req, res, next) => {
  try {
    const { name, email, department, password, confirmPassword } = req.body;

    if (!name || !email || !department || !password || !confirmPassword) {
      req.flash('error', 'All fields are required.');
      return res.redirect('/signup');
    }

    if (password !== confirmPassword) {
      req.flash('error', 'Passwords do not match.');
      return res.redirect('/signup');
    }

    if (password.length < 8) {
      req.flash('error', 'Password must be at least 8 characters long.');
      return res.redirect('/signup');
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      req.flash('error', 'An account with that email already exists.');
      return res.redirect('/signup');
    }

    const adminEmail = (process.env.ADMIN_EMAIL || '').toLowerCase();
    const role = adminEmail && email.toLowerCase() === adminEmail ? 'admin' : 'student';

    const user = await User.create({
      name,
      email,
      department,
      password,
      role
    });

    req.session.userId = user._id;
    req.flash('success', 'Account created successfully.');
    res.redirect('/resources');
  } catch (error) {
    next(error);
  }
};

const renderLogin = (req, res) => {
  res.render('auth/login', { title: 'Sign In' });
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      req.flash('error', 'Email and password are required.');
      return res.redirect('/login');
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      req.flash('error', 'Invalid email or password.');
      return res.redirect('/login');
    }

    const passwordMatches = await user.comparePassword(password);
    if (!passwordMatches) {
      req.flash('error', 'Invalid email or password.');
      return res.redirect('/login');
    }

    req.session.userId = user._id;
    req.flash('success', 'Welcome back.');
    res.redirect('/resources');
  } catch (error) {
    next(error);
  }
};

const logout = (req, res) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
};

module.exports = {
  renderSignup,
  signup,
  renderLogin,
  login,
  logout
};
