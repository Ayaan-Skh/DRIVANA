const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Car = require('../models/Car');
const { protect, sellerOnly } = require('../middleware/auth');

const router = express.Router();

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `car-${unique}${path.extname(file.originalname)}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only images allowed'));
  }
});

// GET /api/cars — all active listings
router.get('/', async (req, res) => {
  try {
    const { brand, fuelType, transmission, bodyType, minPrice, maxPrice, city, sort } = req.query;
    const filter = { isActive: true };

    if (brand)        filter.brand = new RegExp(brand, 'i');
    if (fuelType)     filter.fuelType = fuelType;
    if (transmission) filter.transmission = transmission;
    if (bodyType)     filter.bodyType = bodyType;
    if (city)         filter.city = new RegExp(city, 'i');
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    let sortObj = { createdAt: -1 };
    if (sort === 'price_asc')  sortObj = { price: 1 };
    if (sort === 'price_desc') sortObj = { price: -1 };
    if (sort === 'year_desc')  sortObj = { year: -1 };

    const cars = await Car.find(filter).populate('seller', 'firstName lastName phone email city').sort(sortObj);
    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/cars/:id
router.get('/:id', async (req, res) => {
  try {
    const car = await Car.findById(req.params.id).populate('seller', 'firstName lastName phone email city');
    if (!car) return res.status(404).json({ message: 'Car not found' });
    car.views += 1;
    await car.save();
    res.json(car);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/cars/seller/my  — seller's own listings
router.get('/seller/my', protect, sellerOnly, async (req, res) => {
  try {
    const cars = await Car.find({ seller: req.user._id }).sort({ createdAt: -1 });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/cars — create listing
router.post('/', protect, sellerOnly, upload.array('images', 6), async (req, res) => {
  try {
    const {
      brand, model, variant, year, price, mileage, fuelType,
      transmission, color, bodyType, condition, owners,
      hasAccident, accidentDetails, description, contactPhone, contactEmail, city
    } = req.body;

    const imagePaths = req.files?.map(f => `/uploads/${f.filename}`) || [];
    if (imagePaths.length < 1) return res.status(400).json({ message: 'At least 1 image required' });

    const car = await Car.create({
      seller: req.user._id,
      brand, model, variant,
      year: Number(year), price: Number(price), mileage: Number(mileage),
      fuelType, transmission, color, bodyType, condition,
      owners: Number(owners) || 1,
      hasAccident: hasAccident === 'true',
      accidentDetails: hasAccident === 'true' ? accidentDetails : '',
      description, images: imagePaths,
      contactPhone, contactEmail, city
    });

    await car.populate('seller', 'firstName lastName phone email');
    res.status(201).json(car);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/cars/:id — seller removes listing
router.delete('/:id', protect, sellerOnly, async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });
    if (car.seller.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not your listing' });

    // Remove image files
    car.images.forEach(imgPath => {
      const full = path.join(__dirname, '..', imgPath);
      if (fs.existsSync(full)) fs.unlinkSync(full);
    });

    await car.deleteOne();
    res.json({ message: 'Listing removed successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/cars/:id/toggle — toggle active status
router.patch('/:id/toggle', protect, sellerOnly, async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) return res.status(404).json({ message: 'Car not found' });
    if (car.seller.toString() !== req.user._id.toString())
      return res.status(403).json({ message: 'Not your listing' });
    car.isActive = !car.isActive;
    await car.save();
    res.json({ isActive: car.isActive });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
