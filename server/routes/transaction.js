const express = require('express');
const router = express.Router();
const { addTransaction, getAllTransactions, getUserTransactions } = require('../controllers/transactionController');

// POST add transaction
router.post('/', addTransaction);

// GET all transactions
router.get('/', getAllTransactions);

// GET transactions for a specific user
router.get('/user/:userId', getUserTransactions);

module.exports = router;
