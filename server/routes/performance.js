const express = require('express');
const router = express.Router();

// Performance routes
router.get('/metrics', (req, res) => {
  res.json({ message: 'Performance metrics' });
});

module.exports = router;