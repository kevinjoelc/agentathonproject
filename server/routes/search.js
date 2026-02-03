const express = require('express');
const router = express.Router();

// Search routes
router.get('/', (req, res) => {
  res.json({ message: 'Search results' });
});

module.exports = router;