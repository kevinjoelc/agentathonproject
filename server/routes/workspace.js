const express = require('express');
const router = express.Router();

// Workspace routes
router.get('/', (req, res) => {
  res.json({ message: 'Workspace data' });
});

module.exports = router;