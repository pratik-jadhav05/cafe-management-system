const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { requireAdmin } = require('../middleware/authMiddleware');

router.get('/', orderController.getOrders);
router.post('/', orderController.placeOrder);
router.put('/:id/status', requireAdmin, orderController.updateOrderStatus);

module.exports = router;
