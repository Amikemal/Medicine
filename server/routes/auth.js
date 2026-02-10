import express from 'express';
import { registerUser, loginUser, loginAdmin, registerAdmin } from '../controllers/authController.js';
import { body } from 'express-validator';

const router = express.Router();


// Support POST /api/Mine/User for registration

router.post(
  '/',
  [
    body('pharmacyName', 'Pharmacy name is required').notEmpty(),
    body('email', 'Invalid email format').isEmail(),
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
  ],
  registerUser
);

// Support POST /api/Mine/User/register for registration

router.post(
  '/register',
  [
    body('pharmacyName', 'Pharmacy name is required').notEmpty(),
    body('email', 'Invalid email format').isEmail(),
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
  ],
  registerUser
);

router.post(
  '/loginUser',
  [
    body('email', 'Invalid email format').isEmail(),
    body('password', 'Password is required').exists(),
  ],
  loginUser
);

router.post(
  '/loginAdmin',
  [
    body('email', 'Invalid email format').isEmail(),
    body('password', 'Password is required').exists(),
  ],
  loginAdmin
);

router.post(
  '/registerAdmin',
  [
    body('email', 'Invalid email format').isEmail(),
    body('password', 'Password must be at least 6 characters').isLength({ min: 6 }),
  ],
  registerAdmin
);

export default router;
