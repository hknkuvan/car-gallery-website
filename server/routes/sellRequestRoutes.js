const express = require('express');
const router = express.Router();
const {
  createSellRequest, getSellRequests, updateRequestStatus, deleteSellRequest
} = require('../controllers/sellRequestController');
const { protect } = require('../middleware/auth');
const { contactLimiter } = require('../middleware/rateLimiter');
const upload = require('../middleware/upload');

// Public
router.post('/', contactLimiter, upload.array('images', 5), createSellRequest);

// Admin
router.get('/', protect, getSellRequests);
router.patch('/:id/status', protect, updateRequestStatus);
router.delete('/:id', protect, deleteSellRequest);

module.exports = router;
