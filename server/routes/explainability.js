const express = require('express');
const router = express.Router();

// Explainability routes
router.get('/explain/:billId', (req, res) => {
  res.json({ message: 'AI explanation data' });
});

module.exports = router;