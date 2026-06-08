const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  brand: { type: String, required: [true, 'Marka alanı zorunludur'], trim: true },
  model: { type: String, required: [true, 'Model alanı zorunludur'], trim: true },
  version: { type: String, trim: true, default: '' },
  year: { type: Number, required: [true, 'Yıl alanı zorunludur'], min: 1990, max: 2030 },
  price: { type: Number, required: [true, 'Fiyat alanı zorunludur'], min: 0 },
  mileage: { type: Number, required: [true, 'Kilometre alanı zorunludur'], min: 0 },
  fuelType: {
    type: String,
    required: [true, 'Yakıt tipi zorunludur'],
    enum: ['Benzin', 'Dizel', 'Hibrit', 'Elektrik', 'LPG', 'Benzin & LPG']
  },
  transmission: {
    type: String,
    required: [true, 'Vites tipi zorunludur'],
    enum: ['Otomatik', 'Manuel', 'Yarı Otomatik']
  },
  engineSize: { type: String, trim: true, default: '' },
  horsepower: { type: String, trim: true, default: '' },
  bodyType: {
    type: String,
    enum: ['Sedan', 'Hatchback', 'SUV', 'Crossover', 'Coupe', 'Cabrio', 'Station Wagon', 'MPV', 'Pick-up', ''],
    default: ''
  },
  color: { type: String, trim: true, default: '' },
  driveType: {
    type: String,
    enum: ['Önden Çekiş', 'Arkadan İtiş', 'Dört Çeker (4WD)', 'Dört Çeker (AWD)', ''],
    default: ''
  },
  condition: {
    type: String,
    enum: ['Sıfır', 'İkinci El'],
    default: 'İkinci El'
  },
  warranty: { type: String, trim: true, default: 'Yok' },
  location: { type: String, trim: true, default: '' },
  description: { type: String, trim: true, default: '' },
  features: [{ type: String }],
  images: [{ type: String }],
  status: {
    type: String,
    enum: ['available', 'sold', 'reserved'],
    default: 'available'
  },
  isFeatured: { type: Boolean, default: false }
}, {
  timestamps: true
});

// Index for search and filter performance
carSchema.index({ brand: 1, model: 1 });
carSchema.index({ price: 1 });
carSchema.index({ year: -1 });
carSchema.index({ status: 1 });
carSchema.index({ isFeatured: 1 });
carSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Car', carSchema);
