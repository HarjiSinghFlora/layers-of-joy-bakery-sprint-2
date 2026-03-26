const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Get all orders
// @route   GET /api/orders
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('items.product', 'name price')
      .populate('createdBy', 'name')
      .sort('-orderDate');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Create order
// @route   POST /api/orders
const createOrder = async (req, res) => {
  try {
    const { customerName, customerEmail, customerPhone, items, pickupDate, notes } = req.body;

    // Calculate totals and check stock
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.productId}` });
      }

      if (product.stockQuantity < item.quantity) {
        return res.status(400).json({ 
          message: `Insufficient stock for ${product.name}. Available: ${product.stockQuantity}` 
        });
      }

      // Update stock
      product.stockQuantity -= item.quantity;
      await product.save();

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        priceAtTime: product.price
      });

      subtotal += product.price * item.quantity;
    }

    const tax = subtotal * 0.13; // 13% tax
    const total = subtotal + tax;

    const order = await Order.create({
      customerName,
      customerEmail,
      customerPhone,
      items: orderItems,
      subtotal,
      tax,
      total,
      pickupDate,
      notes,
      createdBy: req.user._id
    });

    const populatedOrder = await Order.findById(order._id)
      .populate('items.product', 'name price')
      .populate('createdBy', 'name');

    res.status(201).json(populatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (order) {
      order.status = status;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getOrders,
  createOrder,
  updateOrderStatus
};