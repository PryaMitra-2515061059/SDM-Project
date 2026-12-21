const express = require('express');
const controller = require('../controllers/onlineOrderController');
const { authenticate } = require('../middlewares/authMiddleware');
const { authenticateCustomer } = require('../middlewares/customerAuthMiddleware');
const { authorizeRoles } = require('../middlewares/authMiddleware');
const router = express.Router();

router.post('/', authenticateCustomer, controller.createOrder);
router.get('/mine', authenticateCustomer, controller.myOrders);
router.get('/admin/all', authenticate, authorizeRoles('OWNER', 'ADMIN', 'KASIR'), controller.adminOrders);
router.patch('/admin/:id', authenticate, authorizeRoles('OWNER', 'ADMIN', 'KASIR'), controller.updateOrder);

module.exports = router;
