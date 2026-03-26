const Contact = require('../models/Contact');

const getContacts = async (req, res, next) => {
  try {
    const { search, sort, tag, favorite } = req.query;

    // Build query
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { phone: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }

    if (tag && tag !== 'All') query.tags = tag;
    if (favorite === 'true') query.isFavorite = true;

    // Build sort
    let sortOption = { createdAt: -1 }; 
    switch (sort) {
      case 'name_asc': sortOption = { name: 1 }; break;
      case 'name_desc': sortOption = { name: -1 }; break;
      case 'newest': sortOption = { createdAt: -1 }; break;
      case 'oldest': sortOption = { createdAt: 1 }; break;
      default: break;
    }

    const contacts = await Contact.find(query)
      .sort(sortOption)
      .collation({ locale: 'en', strength: 2 }); 

    // Stats
    const total = await Contact.countDocuments();
    const favorites = await Contact.countDocuments({ isFavorite: true });

    // Contacts added this week
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const recent = await Contact.countDocuments({ createdAt: { $gte: oneWeekAgo } });

    res.json({
      success: true,
      count: contacts.length,
      stats: { total, favorites, recent },
      data: contacts,
    });
  } catch (error) {
    next(error);
  }
};

const getContact = async (req, res, next) => {
  try {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      const error = new Error('Contact not found');
      error.statusCode = 404;
      return next(error);
    }
    res.json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
};

const createContact = async (req, res, next) => {
  try {
    // Assign a random avatar color from a curated palette
    const palette = [
      '#6366f1', '#8b5cf6', '#ec4899', '#f59e0b',
      '#10b981', '#3b82f6', '#ef4444', '#14b8a6',
      '#f97316', '#06b6d4',
    ];
    const avatarColor = palette[Math.floor(Math.random() * palette.length)];

    const contact = await Contact.create({ ...req.body, avatarColor });
    res.status(201).json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
};

const updateContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!contact) {
      const error = new Error('Contact not found');
      error.statusCode = 404;
      return next(error);
    }
    res.json({ success: true, data: contact });
  } catch (error) {
    next(error);
  }
};

const deleteContact = async (req, res, next) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      const error = new Error('Contact not found');
      error.statusCode = 404;
      return next(error);
    }
    res.json({ success: true, message: 'Contact deleted successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
};
