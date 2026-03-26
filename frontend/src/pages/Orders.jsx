import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  TextField,
  InputAdornment,
  Grid,
  Card,
  CardContent,
  CircularProgress,
  Alert
} from '@mui/material';
import {
  Add,
  Search,
  MoreVert,
  CheckCircle,
  Cancel,
  LocalShipping
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import '../styles/pages/Orders.css';
import logo from '../assets/logo.png';

const statusColors = {
  pending: 'warning',
  confirmed: 'info',
  preparing: 'primary',
  ready: 'success',
  completed: 'success',
  cancelled: 'error'
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
  try {
    const response = await axios.get('http://localhost:5000/api/orders', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setOrders(response.data);
  } catch (error) {
    console.log('API failed, using demo data');
    // Use demo data if API fails
    setOrders([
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
      },
      {
        _id: '3',
        orderNumber: 'ORD-003',
        customerName: 'Alice Johnson',
        customerEmail: 'alice@example.com',
        total: 48.50,
        status: 'preparing',
        orderDate: new Date().toISOString(),
        pickupDate: new Date().toISOString(),
        items: []
      }
    ]);
  } finally {
    setLoading(false);
  }
};

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, 
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success(`Order status updated to ${newStatus}`);
      fetchOrders();
    } catch (error) {
      toast.error('Failed to update order status');
    }
    handleMenuClose();
  };

  const handleMenuOpen = (event, order) => {
    setAnchorEl(event.currentTarget);
    setSelectedOrder(order);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedOrder(null);
  };

  const filteredOrders = orders.filter(order =>
    order.orderNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.customerEmail?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getOrderStats = () => {
    return {
      total: orders.length,
      pending: orders.filter(o => o.status === 'pending').length,
      preparing: orders.filter(o => o.status === 'preparing').length,
      completed: orders.filter(o => o.status === 'completed').length,
      revenue: orders
        .filter(o => o.status === 'completed')
        .reduce((sum, o) => sum + o.total, 0)
        .toFixed(2)
    };
  };

  const stats = getOrderStats();

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ bgcolor: '#f5f5f5', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" fontWeight={600}>
            Order Management
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => navigate('/orders/new')}
            sx={{ borderRadius: 2 }}
          >
            New Order
          </Button>
        </Box>

        {/* Stats Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>Total Orders</Typography>
                <Typography variant="h4">{stats.total}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card sx={{ borderLeft: '4px solid #ff9800' }}>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>Pending</Typography>
                <Typography variant="h4">{stats.pending}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card sx={{ borderLeft: '4px solid #2196f3' }}>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>Preparing</Typography>
                <Typography variant="h4">{stats.preparing}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card sx={{ borderLeft: '4px solid #4caf50' }}>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>Completed</Typography>
                <Typography variant="h4">{stats.completed}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={2.4}>
            <Card sx={{ borderLeft: '4px solid #d49b3b' }}>
              <CardContent>
                <Typography color="textSecondary" gutterBottom>Revenue</Typography>
                <Typography variant="h4">${stats.revenue}</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Search */}
        <TextField
          fullWidth
          placeholder="Search by order number, customer name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{ mb: 3 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <Search />
              </InputAdornment>
            ),
          }}
        />

        {/* Orders Table */}
        {filteredOrders.length === 0 ? (
          <Alert severity="info">No orders found.</Alert>
        ) : (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: '#d49b3b' }}>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>Order #</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>Customer</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>Date</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>Items</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>Total</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>Status</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>Pickup Date</TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredOrders.map((order) => (
                  <TableRow key={order._id} hover>
                    <TableCell>
                      <Typography fontWeight={600}>{order.orderNumber}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography>{order.customerName}</Typography>
                      <Typography variant="caption" color="textSecondary">
                        {order.customerEmail}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {new Date(order.orderDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>{order.items?.length || 0} items</TableCell>
                    <TableCell>
                      <Typography fontWeight={600}>${order.total?.toFixed(2)}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={order.status?.toUpperCase()}
                        color={statusColors[order.status]}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      {new Date(order.pickupDate).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={(e) => handleMenuOpen(e, order)}
                      >
                        <MoreVert />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        {/* Status Update Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={() => handleStatusChange(selectedOrder?._id, 'confirmed')}>
            <CheckCircle sx={{ mr: 1, color: '#2196f3' }} /> Confirm
          </MenuItem>
          <MenuItem onClick={() => handleStatusChange(selectedOrder?._id, 'preparing')}>
            <LocalShipping sx={{ mr: 1, color: '#ff9800' }} /> Start Preparing
          </MenuItem>
          <MenuItem onClick={() => handleStatusChange(selectedOrder?._id, 'ready')}>
            <CheckCircle sx={{ mr: 1, color: '#4caf50' }} /> Mark Ready
          </MenuItem>
          <MenuItem onClick={() => handleStatusChange(selectedOrder?._id, 'completed')}>
            <CheckCircle sx={{ mr: 1, color: '#4caf50' }} /> Complete
          </MenuItem>
          <MenuItem onClick={() => handleStatusChange(selectedOrder?._id, 'cancelled')}>
            <Cancel sx={{ mr: 1, color: '#f44336' }} /> Cancel
          </MenuItem>
        </Menu>
      </Container>
    </Box>
  );
};

export default Orders;