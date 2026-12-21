const express = require('express');
const controller = require('../controllers/customerAuthController');
const { authenticateCustomer } = require('../middlewares/customerAuthMiddleware');
const router = express.Router();
router.post('/register', controller.register);
router.post('/login', controller.login);
router.get('/me', authenticateCustomer, controller.me);
module.exports = router;
