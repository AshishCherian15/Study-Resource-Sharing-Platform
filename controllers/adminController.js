const Resource = require('../models/Resource');

const dashboard = async (req, res, next) => {
  try {
    const [resourceCount, fileCount, linkCount, recentResources] = await Promise.all([
      Resource.countDocuments(),
      Resource.countDocuments({ resourceType: 'file' }),
      Resource.countDocuments({ resourceType: 'link' }),
      Resource.find().sort({ createdAt: -1 }).limit(8).lean()
    ]);

    res.render('admin/dashboard', {
      title: 'Admin Dashboard',
      resourceCount,
      fileCount,
      linkCount,
      recentResources
    });
  } catch (error) {
    next(error);
  }
};

const manageResources = async (req, res, next) => {
  try {
    const resources = await Resource.find().sort({ createdAt: -1 }).lean();
    res.render('admin/resources', {
      title: 'Manage Resources',
      resources
    });
  } catch (error) {
    next(error);
  }
};

const removeResource = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      req.flash('error', 'Resource not found.');
      return res.redirect('/admin/resources');
    }

    if (resource.filePath) {
      const fs = require('fs');
      const path = require('path');
      const storedPath = path.join(__dirname, '..', resource.filePath);
      if (fs.existsSync(storedPath)) {
        fs.unlinkSync(storedPath);
      }
    }

    await resource.deleteOne();
    req.flash('success', 'Resource removed by admin.');
    res.redirect('/admin/resources');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  dashboard,
  manageResources,
  removeResource
};
