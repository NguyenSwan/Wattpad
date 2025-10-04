const express = require('express');
const userController = require('../controllers/userController');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware'); 

// Public routes
router.post('/register', userController.register);
router.post('/login', userController.login);

// Protected routes (thêm auth sau)
router.get('/profile', authMiddleware, userController.getProfile);
router.get('/users', userController.getAllUsers);  // Test

module.exports = router;