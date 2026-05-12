/**
 * Creates a standardised API response object.
 * @param {boolean} success
 * @param {string}  message
 * @param {*}       data
 * @param {object}  meta  – optional pagination / extra info
 */
const apiResponse = (success, message, data = null, meta = {}) => ({
  success,
  message,
  ...(data !== null && { data }),
  ...(Object.keys(meta).length && { meta }),
});

/**
 * Wraps an async route handler and forwards errors to Express error middleware.
 * Eliminates repetitive try/catch in controllers.
 * @param {Function} fn
 * @returns {Function}
 */
const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

/**
 * Build a MongoDB pagination object from query params.
 * @param {{ page?: string|number, limit?: string|number }} query
 * @returns {{ skip: number, limit: number, page: number }}
 */
const paginate = (query) => {
  const page  = Math.max(1, parseInt(query.page)  || 1);
  const limit = Math.min(100, parseInt(query.limit) || 20);
  return { skip: (page - 1) * limit, limit, page };
};

module.exports = { apiResponse, asyncHandler, paginate };
