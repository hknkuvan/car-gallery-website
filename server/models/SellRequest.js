const mongoose = require('mongoose');

const sellRequestSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'İsim alanı zorunludur'], trim: true },
  phone: { type: String, required: [true, 'Telefon alanı zorunludur'], trim: true },
  email: { type: String, required: [true, 'Email alanı zorunludur'], trim: true, lowercase: true },
  brand: { type: String, required: [true, 'Marka alanı zorunludur'], trim: true },
  model: { type: String, required: [true, 'Model alanı zorunludur'], trim: true },
  year: { type: Number, required: [true, 'Yıl alanı zorunludur'] },
  mileage: { type: Number, required: [true, 'Kilometre alanı zorunludur'] },
  fuelType: { type: String, trim: true, default: '' },
  transmission: { type: String, trim: true, default: '' },
  condition: { type: String, trim: true, default: '' },
  expectedPrice: { type: Number, default: 0 },
  description: { type: String, trim: true, default: '' },
  images: [{ type: String }],
  status: {
    type: String,
    enum: ['new', 'contacted', 'closed'],
    default: 'new'
  }
}, {
  timestamps: true
});

sellRequestSchema.index({ status: 1 });
sellRequestSchema.index({ createdAt: -1 });

module.exports = mongoose.model('SellRequest', sellRequestSchema);
