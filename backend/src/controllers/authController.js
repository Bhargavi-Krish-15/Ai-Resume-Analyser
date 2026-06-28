const { createUser, findUserByEmail, verifyPassword } = require('../services/userService');
const { signToken } = require('../config/jwt');
const { success, error } = require('../utils/responseFormatter');

async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json(error('Name, email, and password are required'));
    }
    if (password.length < 8) {
      return res.status(400).json(error('Password must be at least 8 characters'));
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(409).json(error('Email already registered'));
    }

    const user = await createUser(name, email, password);
    const token = signToken({ userId: user.id });

    res.status(201).json(success({ user, token }, 'Registration successful'));
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json(error('Email and password are required'));
    }

    const user = await findUserByEmail(email);
    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return res.status(401).json(error('Invalid email or password'));
    }

    const token = signToken({ userId: user.id });
    const { password_hash, ...safeUser } = user;

    res.json(success({ user: safeUser, token }, 'Login successful'));
  } catch (err) {
    next(err);
  }
}

async function getMe(req, res) {
  res.json(success({ user: req.user }));
}

module.exports = { register, login, getMe };
