const express = require('express');
const upload = require('../middleware/upload');
const { requireAuth } = require('../middleware/auth');
const {
  listResources,
  renderNewResource,
  createResource,
  downloadResource,
  deleteResource
} = require('../controllers/resourceController');

const router = express.Router();

router.get('/resources', listResources);
router.get('/resources/new', requireAuth, renderNewResource);
router.post('/resources', requireAuth, upload.single('resourceFile'), createResource);
router.get('/resources/:id/download', requireAuth, downloadResource);
router.delete('/resources/:id', requireAuth, deleteResource);

module.exports = router;
