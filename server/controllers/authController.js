const pool = require('../config/db');

// LOGIN
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) return res.status(401).json({ message: 'User not found' });

    const user = rows[0];
    if (user.password !== password) return res.status(401).json({ message: 'Invalid credentials' });

    res.status(200).json({ message: 'Login successful', token: 'fake-jwt-token' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// SIGNUP
exports.signupUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length > 0) return res.status(400).json({ message: 'User already exists' });

    await pool.query('INSERT INTO users (email, password) VALUES (?, ?)', [email, password]);
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
