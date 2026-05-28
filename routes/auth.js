const express = require('express');
const {
  renderSignup,
  signup,
  renderLogin,
  login,
  logout
} = require('../controllers/authController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/signup', renderSignup);
router.post('/signup', signup);
router.get('/login', renderLogin);
router.post('/login', login);
router.post('/logout', requireAuth, logout);

module.exports = router;
