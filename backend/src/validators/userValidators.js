const { body } = require('express-validator');

exports.validateSignup = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('name').trim().notEmpty().withMessage('Name is required'),
];

exports.validateProfileUpdate = [
  body('profile.age').optional().isInt({ min: 10, max: 120 }),
  body('profile.weight').optional().isFloat({ min: 1 }),
  body('profile.height').optional().isFloat({ min: 1 }),
  body('profile.fitnessGoal').optional().isIn(['lose_weight', 'maintain', 'gain_muscle', 'improve_endurance']),
  body('profile.activityLevel').optional().isIn(['sedentary', 'light', 'moderate', 'active', 'very_active']),
];
