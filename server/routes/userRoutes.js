import express from 'express';
import { registerUser, loginUser, getUserProfile, getUsers } from '../controllers/userController.js';
import { protect, adminOnly } from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/profile', protect, getUserProfile);
router.get('/', protect, adminOnly, getUsers);

export default router;
