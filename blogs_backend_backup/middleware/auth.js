// middleware/auth.js
const jwt = require('jsonwebtoken');
const secret = process.env.JWT_SECRET || 'devSecret';

module.exports = (req, res, next) => {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer') ? auth.split(' ')[1] : null;

  if (!token) return res.status(401).json({ msg: 'No token provided' });

  try {
    const decoded = jwt.verify(token, secret);
    req.user = decoded;  //  Yahan set hota hai
    next();
  } catch {
    res.status(401).json({ msg: 'Invalid token' });
  }
};
