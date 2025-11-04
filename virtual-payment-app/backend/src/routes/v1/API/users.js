const express = require('express');
const router = express.Router();
const userController = require('../../../controllers/userController');
const authMiddleware = require('../../../middleware/authMiddleware');

// Get user details
router.get('/:id', authMiddleware.verifyToken, userController.getUserById);

// Update user details
router.put('/:id', authMiddleware.verifyToken, userController.updateUser);

// Delete user
router.delete('/:id', authMiddleware.verifyToken, userController.deleteUser);

module.exports = router;