const express = require('express');
const router = express.Router();
const { getMe, syncUser, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // All user routes are protected

router.get('/me', getMe);
router.post('/sync', syncUser);
router.put('/profile', updateProfile);

module.exports = router;
