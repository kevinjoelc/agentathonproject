const express = require('express');
const router = express.Router();

// Extended analytics routes
router.get('/sales-trends', (req, res) => {
  res.json({ message: 'Sales trends data' });
});

router.get('/inventory-insights', (req, res) => {
  res.json({ message: 'Inventory insights data' });
});

module.exports = router;