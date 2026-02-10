import jwt from 'jsonwebtoken';
import { User } from '../models/user.js';
import { Admin } from '../models/admin.js';

export const protect = async (req, res, next) => {
  let token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // try loading a User first
    let found = await User.findById(decoded.id).select('-password');
    if (!found) {
      // try admin collection
      found = await Admin.findById(decoded.id).select('-password');
    }
    if (!found) return res.status(401).json({ msg: 'User not found' });
    req.user = found;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
