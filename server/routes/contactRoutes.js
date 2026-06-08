const express = require('express');
const router = express.Router();
const {
  createContact, getContacts, markAsRead, deleteContact, getUnreadCount
} = require('../controllers/contactController');
const { protect } = require('../middleware/auth');
const { contactLimiter } = require('../middleware/rateLimiter');

// Public
router.post('/', contactLimiter, createContact);

// Admin
router.get('/', protect, getContacts);
router.get('/unread-count', protect, getUnreadCount);
router.patch('/:id/read', protect, markAsRead);
router.delete('/:id', protect, deleteContact);

module.exports = router;
