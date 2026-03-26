const express = require('express');
const router = express.Router();
const {
  getContacts,
  getContact,
  createContact,
  updateContact,
  deleteContact,
} = require('../controllers/contactController');

//contacts
router.route('/').get(getContacts).post(createContact);

//contacts/:id
router.route('/:id').get(getContact).put(updateContact).delete(deleteContact);

module.exports = router;
