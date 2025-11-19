const pool = require('../config/db');

// Add transaction
exports.addTransaction = async (req, res) => {
  const { userId, amount, description } = req.body;
  try {
    await pool.query(
      'INSERT INTO transactions (user_id, amount, description) VALUES (?, ?, ?)',
      [userId, amount, description]
    );
    res.status(201).json({ message: 'Transaction added successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all transactions
exports.getAllTransactions = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM transactions');
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get transactions for a specific user
exports.getUserTransactions = async (req, res) => {
  const { userId } = req.params;
  try {
    const [rows] = await pool.query('SELECT * FROM transactions WHERE user_id = ?', [userId]);
    res.status(200).json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
