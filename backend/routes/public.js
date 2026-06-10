const express = require('express');
const router = express.Router();

router.get('/ads', (req, res) => {
  res.json({ message: 'Public ads list' });
});

module.exports = router;