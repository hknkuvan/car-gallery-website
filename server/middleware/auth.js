const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');

      if (!req.user) {
        return res.status(401).json({ message: 'Yetkilendirme başarısız. Kullanıcı bulunamadı.' });
      }

      next();
    } catch (error) {
      return res.status(401).json({ message: 'Yetkilendirme başarısız. Geçersiz token.' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Yetkilendirme başarısız. Token bulunamadı.' });
  }
};

module.exports = { protect };
