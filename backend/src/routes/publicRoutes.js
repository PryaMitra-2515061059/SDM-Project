const express = require('express');
const controller = require('../controllers/publicController');
const router = express.Router();
router.get('/menu', controller.getMenu);
router.get('/payment-methods', controller.getPaymentMethods);
module.exports = router;
