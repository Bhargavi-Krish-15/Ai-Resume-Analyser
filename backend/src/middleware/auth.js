const { verifyToken } = require('../config/jwt');
const { pool } = require('../config/database');
const { unauthorized } = require('../utils/responseFormatter');

async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json(unauthorized('No token provided'));
    }

    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);

    const result = await pool.query(
      'SELECT id, name, email FROM users WHERE id = $1',
      [decoded.userId]
    );

    if (!result.rows[0]) {
      return res.status(401).json(unauthorized('User not found'));
    }

    req.user = result.rows[0];
    next();
  } catch (err) {
    return res.status(401).json(unauthorized('Invalid or expired token'));
  }
}

module.exports = { authenticate };
