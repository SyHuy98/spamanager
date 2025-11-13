const Staff = require('../models/Staff');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// @desc    Register new staff
// @route   POST /api/auth/register
// @access  Public (should be protected in production)
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    const staff = await Staff.create({
      name,
      email,
      password,
      phone,
      role
    });

    const token = generateToken(staff._id);

    res.status(201).json({
      success: true,
      token,
      data: {
        id: staff._id,
        name: staff.name,
        email: staff.email,
        role: staff.role
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Login staff
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Vui lòng nhập email và mật khẩu'
      });
    }

    const staff = await Staff.findOne({ email }).select('+password');

    if (!staff) {
      return res.status(401).json({
        success: false,
        message: 'Email hoặc mật khẩu không đúng'
      });
    }

    const isMatch = await staff.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Email hoặc mật khẩu không đúng'
      });
    }

    if (!staff.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Tài khoản đã bị vô hiệu hóa'
      });
    }

    const token = generateToken(staff._id);

    res.status(200).json({
      success: true,
      token,
      data: {
        id: staff._id,
        name: staff.name,
        email: staff.email,
        role: staff.role
      }
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// @desc    Get current logged in staff
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  try {
    const staff = await Staff.findById(req.user.id);

    res.status(200).json({
      success: true,
      data: staff
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};
