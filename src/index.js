const express = require('express');
const router = express.Router();

router.use('/auth', require('./auth.routes.js'));
router.use('/tasks', require('./task.routes.js'));

module.exports = router;