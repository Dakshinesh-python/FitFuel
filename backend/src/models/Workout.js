const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ['strength', 'cardio', 'flexibility', 'hiit', 'yoga', 'other'],
      default: 'other',
    },
    duration: { type: Number, required: true }, // minutes
    caloriesBurned: { type: Number, default: 0 },
    exercises: [
      {
        name: { type: String, required: true },
        sets: { type: Number },
        reps: { type: Number },
        weight: { type: Number }, // kg
        duration: { type: Number }, // seconds (for cardio-type)
        notes: { type: String },
      },
    ],
    notes: { type: String, default: '' },
    completedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Workout', workoutSchema);
