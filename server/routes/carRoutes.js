const express = require('express');
const router = express.Router();
const {
  getCars, getFeaturedCars, getLatestCars, getCarById,
  createCar, updateCar, deleteCar, updateCarStatus,
  toggleFeatured, getStats
} = require('../controllers/carController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

// Public routes
router.get('/', getCars);
router.get('/featured', getFeaturedCars);
router.get('/latest', getLatestCars);
router.get('/stats', protect, getStats);
router.get('/:id', getCarById);

// Admin routes
router.post('/', protect, upload.array('images', 15), createCar);
router.put('/:id', protect, upload.array('images', 15), updateCar);
router.delete('/:id', protect, deleteCar);
router.patch('/:id/status', protect, updateCarStatus);
router.patch('/:id/featured', protect, toggleFeatured);

module.exports = router;
