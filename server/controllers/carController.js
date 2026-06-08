const Car = require('../models/Car');

// @desc    Get all cars with filtering, sorting, pagination
// @route   GET /api/cars
// @access  Public
const getCars = async (req, res) => {
  try {
    const {
      brand, model, minPrice, maxPrice, minYear, maxYear,
      minMileage, maxMileage, fuelType, transmission, bodyType,
      color, status, featured, condition, location,
      search, sort, page = 1, limit = 12
    } = req.query;

    const filter = {};

    if (brand) filter.brand = { $regex: brand, $options: 'i' };
    if (model) filter.model = { $regex: model, $options: 'i' };
    if (fuelType) filter.fuelType = fuelType;
    if (transmission) filter.transmission = transmission;
    if (bodyType) filter.bodyType = bodyType;
    if (color) filter.color = { $regex: color, $options: 'i' };
    if (status) filter.status = status;
    if (condition) filter.condition = condition;
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (featured === 'true') filter.isFeatured = true;

    // Price range
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    // Year range
    if (minYear || maxYear) {
      filter.year = {};
      if (minYear) filter.year.$gte = Number(minYear);
      if (maxYear) filter.year.$lte = Number(maxYear);
    }

    // Mileage range
    if (minMileage || maxMileage) {
      filter.mileage = {};
      if (minMileage) filter.mileage.$gte = Number(minMileage);
      if (maxMileage) filter.mileage.$lte = Number(maxMileage);
    }

    // Text search
    if (search) {
      filter.$or = [
        { brand: { $regex: search, $options: 'i' } },
        { model: { $regex: search, $options: 'i' } },
        { version: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Sorting
    let sortOption = { createdAt: -1 };
    if (sort === 'price_asc') sortOption = { price: 1 };
    else if (sort === 'price_desc') sortOption = { price: -1 };
    else if (sort === 'newest') sortOption = { createdAt: -1 };
    else if (sort === 'oldest') sortOption = { createdAt: 1 };
    else if (sort === 'mileage_asc') sortOption = { mileage: 1 };
    else if (sort === 'year_desc') sortOption = { year: -1 };

    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [cars, total] = await Promise.all([
      Car.find(filter).sort(sortOption).skip(skip).limit(limitNum),
      Car.countDocuments(filter)
    ]);

    res.json({
      cars,
      page: pageNum,
      limit: limitNum,
      total,
      pages: Math.ceil(total / limitNum)
    });
  } catch (error) {
    res.status(500).json({ message: 'Araçlar yüklenirken hata oluştu', error: error.message });
  }
};

// @desc    Get featured cars
// @route   GET /api/cars/featured
// @access  Public
const getFeaturedCars = async (req, res) => {
  try {
    const cars = await Car.find({ isFeatured: true, status: 'available' })
      .sort({ createdAt: -1 })
      .limit(8);
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: 'Öne çıkan araçlar yüklenirken hata oluştu' });
  }
};

// @desc    Get latest cars
// @route   GET /api/cars/latest
// @access  Public
const getLatestCars = async (req, res) => {
  try {
    const cars = await Car.find({ status: 'available' })
      .sort({ createdAt: -1 })
      .limit(8);
    res.json(cars);
  } catch (error) {
    res.status(500).json({ message: 'Son eklenen araçlar yüklenirken hata oluştu' });
  }
};

// @desc    Get single car
// @route   GET /api/cars/:id
// @access  Public
const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Araç bulunamadı' });
    }
    res.json(car);
  } catch (error) {
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Geçersiz araç ID' });
    }
    res.status(500).json({ message: 'Araç yüklenirken hata oluştu' });
  }
};

// @desc    Create car
// @route   POST /api/cars
// @access  Private/Admin
const createCar = async (req, res) => {
  try {
    const carData = { ...req.body };

    // Handle features as array
    if (typeof carData.features === 'string') {
      carData.features = carData.features.split(',').map(f => f.trim()).filter(Boolean);
    }

    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      carData.images = req.files.map(file => `/uploads/${file.filename}`);
    }

    // Handle images sent as URLs
    if (typeof carData.images === 'string') {
      carData.images = carData.images.split(',').map(i => i.trim()).filter(Boolean);
    }

    const car = await Car.create(carData);
    res.status(201).json(car);
  } catch (error) {
    res.status(400).json({ message: 'Araç eklenirken hata oluştu', error: error.message });
  }
};

// @desc    Update car
// @route   PUT /api/cars/:id
// @access  Private/Admin
const updateCar = async (req, res) => {
  try {
    const carData = { ...req.body };

    if (typeof carData.features === 'string') {
      carData.features = carData.features.split(',').map(f => f.trim()).filter(Boolean);
    }

    // Handle new uploaded images
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => `/uploads/${file.filename}`);
      // If existing images are sent, merge them
      if (carData.existingImages) {
        const existing = typeof carData.existingImages === 'string'
          ? carData.existingImages.split(',').filter(Boolean)
          : carData.existingImages;
        carData.images = [...existing, ...newImages];
      } else {
        carData.images = newImages;
      }
      delete carData.existingImages;
    } else if (carData.existingImages) {
      carData.images = typeof carData.existingImages === 'string'
        ? carData.existingImages.split(',').filter(Boolean)
        : carData.existingImages;
      delete carData.existingImages;
    }

    if (typeof carData.images === 'string') {
      carData.images = carData.images.split(',').map(i => i.trim()).filter(Boolean);
    }

    const car = await Car.findByIdAndUpdate(req.params.id, carData, {
      new: true,
      runValidators: true
    });

    if (!car) {
      return res.status(404).json({ message: 'Araç bulunamadı' });
    }

    res.json(car);
  } catch (error) {
    res.status(400).json({ message: 'Araç güncellenirken hata oluştu', error: error.message });
  }
};

// @desc    Delete car
// @route   DELETE /api/cars/:id
// @access  Private/Admin
const deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Araç bulunamadı' });
    }
    res.json({ message: 'Araç başarıyla silindi' });
  } catch (error) {
    res.status(500).json({ message: 'Araç silinirken hata oluştu' });
  }
};

// @desc    Update car status
// @route   PATCH /api/cars/:id/status
// @access  Private/Admin
const updateCarStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['available', 'sold', 'reserved'].includes(status)) {
      return res.status(400).json({ message: 'Geçersiz durum değeri' });
    }

    const car = await Car.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!car) {
      return res.status(404).json({ message: 'Araç bulunamadı' });
    }

    res.json(car);
  } catch (error) {
    res.status(500).json({ message: 'Durum güncellenirken hata oluştu' });
  }
};

// @desc    Toggle featured status
// @route   PATCH /api/cars/:id/featured
// @access  Private/Admin
const toggleFeatured = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ message: 'Araç bulunamadı' });
    }

    car.isFeatured = !car.isFeatured;
    await car.save();

    res.json(car);
  } catch (error) {
    res.status(500).json({ message: 'Öne çıkarma güncellenirken hata oluştu' });
  }
};

// @desc    Get admin stats
// @route   GET /api/cars/stats
// @access  Private/Admin
const getStats = async (req, res) => {
  try {
    const [total, available, sold, reserved, featured] = await Promise.all([
      Car.countDocuments(),
      Car.countDocuments({ status: 'available' }),
      Car.countDocuments({ status: 'sold' }),
      Car.countDocuments({ status: 'reserved' }),
      Car.countDocuments({ isFeatured: true })
    ]);

    res.json({ total, available, sold, reserved, featured });
  } catch (error) {
    res.status(500).json({ message: 'İstatistikler yüklenirken hata oluştu' });
  }
};

module.exports = {
  getCars, getFeaturedCars, getLatestCars, getCarById,
  createCar, updateCar, deleteCar, updateCarStatus,
  toggleFeatured, getStats
};
