const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'İsim alanı zorunludur'], trim: true },
  phone: { type: String, required: [true, 'Telefon alanı zorunludur'], trim: true },
  email: { type: String, required: [true, 'Email alanı zorunludur'], trim: true, lowercase: true },
  subject: { type: String, required: [true, 'Konu alanı zorunludur'], trim: true },
  message: { type: String, required: [true, 'Mesaj alanı zorunludur'], trim: true },
  isRead: { type: Boolean, default: false }
}, {
  timestamps: true
});

contactSchema.index({ isRead: 1 });
contactSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Contact', contactSchema);
