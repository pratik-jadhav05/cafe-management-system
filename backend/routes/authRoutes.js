const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authMiddleware, requireAdmin } = require('../middleware/authMiddleware');

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', authController.login);

// @route   POST /api/auth/register
// @desc    Register a new standard user
// @access  Public
router.post('/register', authController.register);

// @route   POST /api/auth/forgot-password
// @desc    Initiate forgot password flow
// @access  Public
router.post('/forgot-password', authController.forgotPassword);

// User Management (Admin Only)
router.get('/users', authMiddleware, requireAdmin, authController.getUsers);
router.delete('/users/:id', authMiddleware, requireAdmin, authController.deleteUser);

module.exports = router;
