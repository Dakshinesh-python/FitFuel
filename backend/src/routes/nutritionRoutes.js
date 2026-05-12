const express = require('express');
const router = express.Router();

// Placeholder routes — to be expanded with controllers
router.get('/', (req, res) => res.json({ success: true, message: 'Nutrition routes live' }));

module.exports = router;
