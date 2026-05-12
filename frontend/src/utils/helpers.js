/**
 * Format a number as a calorie string
 * @param {number} n
 * @returns {string} e.g. "1,840 kcal"
 */
export const formatCalories = (n) =>
  n != null ? `${Number(n).toLocaleString()} kcal` : '—';

/**
 * Format a macro value with unit
 * @param {number} n
 * @param {string} unit
 * @returns {string} e.g. "54 g"
 */
export const formatMacro = (n, unit = 'g') =>
  n != null ? `${Number(n).toFixed(1)} ${unit}` : '—';

/**
 * Compute BMR using Mifflin-St Jeor equation
 * @param {{ weight: number, height: number, age: number, gender: string }} params
 * @returns {number} BMR in kcal/day
 */
export const calcBMR = ({ weight, height, age, gender }) => {
  const base = 10 * weight + 6.25 * height - 5 * age;
  return gender === 'female' ? base - 161 : base + 5;
};

const ACTIVITY_MULTIPLIERS = {
  sedentary:  1.2,
  light:      1.375,
  moderate:   1.55,
  active:     1.725,
  very_active: 1.9,
};

/**
 * Compute TDEE (Total Daily Energy Expenditure)
 * @param {object} profile
 * @returns {number} TDEE in kcal/day
 */
export const calcTDEE = (profile) => {
  const bmr = calcBMR(profile);
  const multiplier = ACTIVITY_MULTIPLIERS[profile.activityLevel] || 1.55;
  return Math.round(bmr * multiplier);
};

/**
 * Capitalise first letter of a string
 */
export const capitalize = (str = '') =>
  str.charAt(0).toUpperCase() + str.slice(1).replace(/_/g, ' ');

/**
 * Format an ISO date string to a readable label
 */
export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
