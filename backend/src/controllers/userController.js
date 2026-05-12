const User = require('../models/User');

/**
 * GET /api/users/me
 * Get currently authenticated user's profile
 */
const getMe = async (req, res, next) => {
  try {
    const user = await User.findOne({ supabaseId: req.user.id });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User profile not found' });
    }
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/users/sync
 * Create or sync user profile after Supabase signup
 */
const syncUser = async (req, res, next) => {
  try {
    const { email, name } = req.body;
    const supabaseId = req.user.id;

    let user = await User.findOne({ supabaseId });

    if (!user) {
      user = await User.create({ supabaseId, email: email || req.user.email, name: name || '' });
    }

    res.status(200).json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

/**
 * PUT /api/users/profile
 * Update user profile
 */
const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findOneAndUpdate(
      { supabaseId: req.user.id },
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

module.exports = { getMe, syncUser, updateProfile };
