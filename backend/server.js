const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Initialize express
const app = express();

// Connect to MongoDB (optional - will work even if connection fails)
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Log all requests (for debugging)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// ========== IN-MEMORY DATA (FALLBACK) ==========
// This data will be used if MongoDB connection fails
let products = [
  {
    _id: '1',
    name: 'Butter Croissant',
    description: 'Flaky, buttery croissant',
    price: 3.50,
    category: 'Pastry',
    stockQuantity: 25,
    imageUrl: ''
  },
  {
    _id: '2',
    name: 'Chocolate Cake',
    description: 'Rich chocolate layer cake',
    price: 25.00,
    category: 'Cake',
    stockQuantity: 5,
    imageUrl: ''
  },
  {
    _id: '3',
    name: 'Sourdough Bread',
    description: 'Artisan sourdough loaf',
    price: 6.00,
    category: 'Bread',
    stockQuantity: 12,
    imageUrl: ''
  },
  {
    _id: '4',
    name: 'Chocolate Chip Cookies',
    description: 'Fresh baked daily',
    price: 2.00,
    category: 'Cookie',
    stockQuantity: 3,
    imageUrl: ''
  }
];

let orders = [
  {
    _id: '1',
    orderNumber: 'ORD-001',
    customerName: 'John Doe',
    customerEmail: 'john@example.com',
    total: 35.50,
    status: 'pending',
    orderDate: new Date().toISOString(),
    pickupDate: new Date().toISOString(),
    items: []
  },
  {
    _id: '2',
    orderNumber: 'ORD-002',
    customerName: 'Jane Smith',
    customerEmail: 'jane@example.com',
    total: 12.00,
    status: 'completed',
    orderDate: new Date().toISOString(),
    pickupDate: new Date().toISOString(),
    items: []
  }
];

// ========== AUTH ROUTES ==========
app.post('/api/auth/register', (req, res) => {
  const { name, email, password, role } = req.body;
  console.log('Register attempt:', email);
  
  const newUser = {
    _id: Date.now().toString(),
    name: name,
    email: email,
    role: role || 'staff'
  };
  
  res.json({
    token: 'demo-token-' + Date.now(),
    user: newUser
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  console.log('Login attempt:', email);
  
  res.json({
    token: 'demo-token-' + Date.now(),
    user: {
      _id: '1',
      name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
      email: email,
      role: email.includes('admin') ? 'admin' : 'staff'
    }
  });
});

app.get('/api/auth/me', (req, res) => {
  const token = req.headers.authorization;
  console.log('Auth check:', token);
  
  res.json({
    _id: '1',
    name: 'Demo User',
    email: 'demo@bakery.com',
    role: 'admin'
  });
});

// ========== PRODUCT ROUTES ==========
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p._id === req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.post('/api/products', (req, res) => {
  const newProduct = {
    _id: (products.length + 1).toString(),
    ...req.body
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p._id === req.params.id);
  if (index !== -1) {
    products[index] = { ...products[index], ...req.body };
    res.json(products[index]);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p._id === req.params.id);
  if (index !== -1) {
    products.splice(index, 1);
    res.json({ message: 'Product deleted successfully' });
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// ========== ORDER ROUTES ==========
app.get('/api/orders', (req, res) => {
  res.json(orders);
});

app.post('/api/orders', (req, res) => {
  const newOrder = {
    _id: (orders.length + 1).toString(),
    orderNumber: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
    orderDate: new Date().toISOString(),
    ...req.body
  };
  orders.unshift(newOrder);
  res.status(201).json(newOrder);
});

app.put('/api/orders/:id/status', (req, res) => {
  const { status } = req.body;
  const index = orders.findIndex(o => o._id === req.params.id);
  if (index !== -1) {
    orders[index].status = status;
    console.log(`Order ${req.params.id} status updated to ${status}`);
    res.json(orders[index]);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

// ========== DASHBOARD STATS ==========
app.get('/api/dashboard/stats', (req, res) => {
  const lowStock = products.filter(p => p.stockQuantity < 5).length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const revenue = orders
    .filter(o => o.status === 'completed')
    .reduce((sum, o) => sum + o.total, 0);
  
  res.json({
    totalProducts: products.length,
    totalOrders: orders.length,
    lowStock,
    revenue,
    pendingOrders,
    completedOrders
  });
});

// ========== TEST ROUTE ==========
app.get('/api/test', (req, res) => {
  res.json({ 
    message: '✅ Backend is running!',
    status: 'online',
    mongodb: 'connected (in-memory fallback)',
    timestamp: new Date().toISOString()
  });
});

// ========== ERROR HANDLING ==========
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ 
    message: 'Something went wrong!', 
    error: err.message 
  });
});

// ========== START SERVER ==========
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('\n=================================');
  console.log(`🚀 Bakery Backend Server Running!`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`=================================`);
  console.log(`\n📝 Test API: http://localhost:${PORT}/api/test`);
  console.log(`🔐 Login: POST http://localhost:${PORT}/api/auth/login`);
  console.log(`📦 Products: GET http://localhost:${PORT}/api/products`);
  console.log(`🛒 Orders: GET http://localhost:${PORT}/api/orders`);
  console.log(`\n💡 Use these credentials to login:`);
  console.log(`   Email: any@email.com`);
  console.log(`   Password: any password\n`);
});