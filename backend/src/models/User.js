const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    supabaseId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    name: {
      type: String,
      trim: true,
      default: '',
    },
    avatar: {
      type: String,
      default: '',
    },
    // ─── Fitness Profile ─────────────────────────────────
    profile: {
      age: { type: Number, min: 10, max: 120 },
      gender: { type: String, enum: ['male', 'female', 'other'] },
      height: { type: Number }, // cm
      weight: { type: Number }, // kg
      goalWeight: { type: Number },
      activityLevel: {
        type: String,
        enum: ['sedentary', 'light', 'moderate', 'active', 'very_active'],
        default: 'moderate',
      },
      fitnessGoal: {
        type: String,
        enum: ['lose_weight', 'maintain', 'gain_muscle', 'improve_endurance'],
        default: 'maintain',
      },
    },
    // ─── Nutrition Preferences ────────────────────────────
    dietaryPreferences: {
      type: [String],
      enum: ['vegetarian', 'vegan', 'gluten_free', 'dairy_free', 'keto', 'paleo'],
      default: [],
    },
    allergies: {
      type: [String],
      default: [],
    },
    // ─── App Settings ─────────────────────────────────────
    isOnboarded: {
      type: Boolean,
      default: false,
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
