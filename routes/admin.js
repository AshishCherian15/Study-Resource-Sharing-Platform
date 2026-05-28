const express = require('express');
const { requireAdmin } = require('../middleware/auth');
const {
  dashboard,
  manageResources,
  removeResource
} = require('../controllers/adminController');

const router = express.Router();

router.use(requireAdmin);

router.get('/', dashboard);
router.get('/resources', manageResources);
router.delete('/resources/:id', removeResource);

module.exports = router;
