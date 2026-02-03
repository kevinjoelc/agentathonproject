const express = require('express');
const router = express.Router();

// Export routes
router.get('/bills', (req, res) => {
  res.json({ message: 'Export bills data' });
});

module.exports = router;