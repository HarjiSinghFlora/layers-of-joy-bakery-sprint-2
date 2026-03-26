const express = require('express');
const {
  getOrders,
  createOrder,
  updateOrderStatus
} = require('../controllers/orderController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.route('/')
  .get(protect, getOrders)
  .post(protect, createOrder);

router.put('/:id/status', protect, updateOrderStatus);

module.exports = router;