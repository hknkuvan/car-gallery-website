const Contact = require('../models/Contact');

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
const createContact = async (req, res) => {
  try {
    const { name, phone, email, subject, message } = req.body;

    if (!name || !phone || !email || !subject || !message) {
      return res.status(400).json({ message: 'Tüm alanlar zorunludur' });
    }

    const contact = await Contact.create({ name, phone, email, subject, message });
    res.status(201).json({ message: 'Mesajınız başarıyla gönderildi. En kısa sürede size dönüş yapacağız.' });
  } catch (error) {
    res.status(500).json({ message: 'Mesaj gönderilirken hata oluştu', error: error.message });
  }
};

// @desc    Get all messages
// @route   GET /api/contact
// @access  Private/Admin
const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    res.status(500).json({ message: 'Mesajlar yüklenirken hata oluştu' });
  }
};

// @desc    Mark message as read
// @route   PATCH /api/contact/:id/read
// @access  Private/Admin
const markAsRead = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({ message: 'Mesaj bulunamadı' });
    }

    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: 'Mesaj güncellenirken hata oluştu' });
  }
};

// @desc    Delete message
// @route   DELETE /api/contact/:id
// @access  Private/Admin
const deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findByIdAndDelete(req.params.id);
    if (!contact) {
      return res.status(404).json({ message: 'Mesaj bulunamadı' });
    }
    res.json({ message: 'Mesaj başarıyla silindi' });
  } catch (error) {
    res.status(500).json({ message: 'Mesaj silinirken hata oluştu' });
  }
};

// @desc    Get unread count
// @route   GET /api/contact/unread-count
// @access  Private/Admin
const getUnreadCount = async (req, res) => {
  try {
    const count = await Contact.countDocuments({ isRead: false });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: 'Sayı yüklenirken hata oluştu' });
  }
};

module.exports = { createContact, getContacts, markAsRead, deleteContact, getUnreadCount };
