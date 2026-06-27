import User from '../models/userModel.js';

export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      if (token.startsWith('mock-jwt-token-for-')) {
        const userId = token.split('mock-jwt-token-for-')[1];

        // Find user in db
        const user = await User.findById(userId).select('-password');
        if (!user) {
          return res.status(401).json({ success: false, message: 'Not authorized, user not found' });
        }

        req.user = user;
        return next();
      }

      return res.status(401).json({ success: false, message: 'Not authorized, invalid token' });
    } catch (error) {
      return res.status(401).json({ success: false, message: 'Not authorized, validation failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
  }
};

export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Not authorized as an admin' });
  }
};
