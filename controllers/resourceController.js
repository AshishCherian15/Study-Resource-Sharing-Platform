const fs = require('fs');
const path = require('path');
const Resource = require('../models/Resource');

const renderHome = async (req, res, next) => {
  try {
    const featuredResources = await Resource.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .lean();

    res.render('home', {
      title: 'Study Resource Sharing Platform',
      featuredResources
    });
  } catch (error) {
    next(error);
  }
};

const listResources = async (req, res, next) => {
  try {
    const { subject = '', q = '' } = req.query;
    const filter = {};

    if (subject) {
      filter.subject = new RegExp(subject, 'i');
    }

    if (q) {
      filter.$or = [
        { title: new RegExp(q, 'i') },
        { subject: new RegExp(q, 'i') },
        { description: new RegExp(q, 'i') }
      ];
    }

    const resources = await Resource.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    const subjects = await Resource.distinct('subject');

    res.render('resources/index', {
      title: 'Browse Resources',
      resources,
      subjects: subjects.sort(),
      filters: { subject, q }
    });
  } catch (error) {
    next(error);
  }
};

const renderNewResource = async (req, res) => {
  const subjects = await Resource.distinct('subject');
  res.render('resources/new', {
    title: 'Upload Resource',
    subjects: subjects.sort()
  });
};

const createResource = async (req, res, next) => {
  try {
    const { title, subject, description, resourceType, linkUrl } = req.body;

    if (!title || !subject || !description || !resourceType) {
      req.flash('error', 'Title, subject, description, and resource type are required.');
      return res.redirect('/resources/new');
    }

    if (resourceType === 'file' && !req.file) {
      req.flash('error', 'Please upload a file for this resource.');
      return res.redirect('/resources/new');
    }

    if (resourceType === 'link' && !linkUrl) {
      req.flash('error', 'Please provide a valid link.');
      return res.redirect('/resources/new');
    }

    const resourceData = {
      title,
      subject,
      description,
      resourceType,
      uploadedBy: req.user._id,
      uploadedByName: req.user.name
    };

    if (resourceType === 'file') {
      resourceData.fileName = req.file.filename;
      resourceData.originalName = req.file.originalname;
      resourceData.filePath = path.join('uploads', 'resources', req.file.filename);
    } else {
      resourceData.linkUrl = linkUrl;
    }

    await Resource.create(resourceData);
    req.flash('success', 'Resource uploaded successfully.');
    res.redirect('/resources');
  } catch (error) {
    next(error);
  }
};

const downloadResource = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id).lean();
    if (!resource) {
      req.flash('error', 'Resource not found.');
      return res.redirect('/resources');
    }

    if (resource.resourceType === 'link') {
      return res.redirect(resource.linkUrl);
    }

    const filePath = path.join(__dirname, '..', resource.filePath);
    if (!fs.existsSync(filePath)) {
      req.flash('error', 'The file is no longer available.');
      return res.redirect('/resources');
    }

    return res.download(filePath, resource.originalName);
  } catch (error) {
    next(error);
  }
};

const deleteResource = async (req, res, next) => {
  try {
    const resource = await Resource.findById(req.params.id);
    if (!resource) {
      req.flash('error', 'Resource not found.');
      return res.redirect('/resources');
    }

    const isOwner = resource.uploadedBy.toString() === req.user._id.toString();
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      req.flash('error', 'You do not have permission to remove this resource.');
      return res.redirect('/resources');
    }

    if (resource.filePath) {
      const storedPath = path.join(__dirname, '..', resource.filePath);
      if (fs.existsSync(storedPath)) {
        fs.unlinkSync(storedPath);
      }
    }

    await resource.deleteOne();
    req.flash('success', 'Resource removed successfully.');
    res.redirect('/resources');
  } catch (error) {
    next(error);
  }
};

module.exports = {
  renderHome,
  listResources,
  renderNewResource,
  createResource,
  downloadResource,
  deleteResource
};
