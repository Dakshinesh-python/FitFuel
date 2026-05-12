const mongoose = require('mongoose');

const nutritionLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    date: { type: Date, default: Date.now, index: true },
    meals: [
      {
        mealType: {
          type: String,
          enum: ['breakfast', 'lunch', 'dinner', 'snack'],
          required: true,
        },
        items: [
          {
            name: { type: String, required: true },
            quantity: { type: Number, default: 1 }, // grams / pieces
            unit: { type: String, default: 'g' },
            calories: { type: Number, default: 0 },
            protein: { type: Number, default: 0 },
            carbs: { type: Number, default: 0 },
            fat: { type: Number, default: 0 },
            fiber: { type: Number, default: 0 },
          },
        ],
      },
    ],
    // Daily totals (computed or stored for quick reads)
    totalCalories: { type: Number, default: 0 },
    totalProtein: { type: Number, default: 0 },
    totalCarbs: { type: Number, default: 0 },
    totalFat: { type: Number, default: 0 },
    waterIntake: { type: Number, default: 0 }, // ml
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('NutritionLog', nutritionLogSchema);
