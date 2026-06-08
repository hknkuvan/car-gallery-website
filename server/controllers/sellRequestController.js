const SellRequest = require('../models/SellRequest');

// @desc    Submit sell car request
// @route   POST /api/sell-requests
// @access  Public
const createSellRequest = async (req, res) => {
  try {
    const { name, phone, email, brand, model, year, mileage } = req.body;

    if (!name || !phone || !email || !brand || !model || !year || !mileage) {
      return res.status(400).json({ message: 'Zorunlu alanları doldurunuz' });
    }

    const requestData = { ...req.body };

    // Handle uploaded images
    if (req.files && req.files.length > 0) {
      requestData.images = req.files.map(file => `/uploads/${file.filename}`);
    }

    const sellRequest = await SellRequest.create(requestData);
    res.status(201).json({
      message: 'Araç satış talebiniz başarıyla alındı. Ekibimiz en kısa sürede sizinle iletişime geçecektir.'
    });
  } catch (error) {
    res.status(500).json({ message: 'Talep gönderilirken hata oluştu', error: error.message });
  }
};

// @desc    Get all sell requests
// @route   GET /api/sell-requests
// @access  Private/Admin
const getSellRequests = async (req, res) => {
  try {
    const requests = await SellRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Talepler yüklenirken hata oluştu' });
  }
};

// @desc    Update sell request status
// @route   PATCH /api/sell-requests/:id/status
// @access  Private/Admin
const updateRequestStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['new', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({ message: 'Geçersiz durum değeri' });
    }

    const request = await SellRequest.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!request) {
      return res.status(404).json({ message: 'Talep bulunamadı' });
    }

    res.json(request);
  } catch (error) {
    res.status(500).json({ message: 'Durum güncellenirken hata oluştu' });
  }
};

// @desc    Delete sell request
// @route   DELETE /api/sell-requests/:id
// @access  Private/Admin
const deleteSellRequest = async (req, res) => {
  try {
    const request = await SellRequest.findByIdAndDelete(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Talep bulunamadı' });
    }
    res.json({ message: 'Talep başarıyla silindi' });
  } catch (error) {
    res.status(500).json({ message: 'Talep silinirken hata oluştu' });
  }
};

module.exports = { createSellRequest, getSellRequests, updateRequestStatus, deleteSellRequest };
