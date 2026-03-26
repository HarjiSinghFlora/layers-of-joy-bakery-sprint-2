import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Pagination,
  Fab,
  Tooltip,
  Alert,
  CircularProgress
} from '@mui/material';
import {
  Search,
  Add,
  Edit,
  Delete,
  Warning
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import '../styles/pages/Products.css';
import logo from '../assets/logo.png';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [page, setPage] = useState(1);
  const { token, user } = useAuth();
  const navigate = useNavigate();
  
  const itemsPerPage = 8;

  useEffect(() => {
    fetchProducts();
  }, []);

 const fetchProducts = async () => {
  try {
    // First try to get from API
    const response = await axios.get('http://localhost:5000/api/products', {
      headers: { Authorization: `Bearer ${token}` }
    });
    setProducts(response.data);
  } catch (error) {
    console.log('API failed, using demo data');
    // Use demo data if API fails
    setProducts([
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
        name: 'Rasmalai Cake',
        description: 'Traditional rasmalai flavor in a soft cake',
        price: 35.00,
        category: 'Fusion Cake',
        stockQuantity: 10,
        imageUrl: ''
      },
      {
        _id: '4',
        name: 'Gulab Jamun Cake',
        description: 'Rich gulab jamun infused cake',
        price: 35.00,
        category: 'Fusion Cake',
        stockQuantity: 8,
        imageUrl: ''
      }
    ]);
  } finally {
    setLoading(false);
  }
};

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Product deleted successfully');
        fetchProducts();
      } catch (error) {
        toast.error('Failed to delete product');
      }
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const paginatedProducts = filteredProducts.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const categories = ['all', 'Croissants', 'Cakes', 'Cookies', 'Breads', 'Pastries', 'Muffins'];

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
            Products Management
          </Typography>
          {user?.role === 'admin' && (
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => navigate('/products/new')}
              sx={{ borderRadius: 2 }}
            >
              Add New Product
            </Button>
          )}
        </Box>

        {/* Search and Filter */}
        <Grid container spacing={2} sx={{ mb: 4 }}>
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={category}
                label="Category"
                onChange={(e) => setCategory(e.target.value)}
              >
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
        </Grid>

        {/* Products Grid */}
        {paginatedProducts.length === 0 ? (
          <Alert severity="info" sx={{ mt: 2 }}>
            No products found. {user?.role === 'admin' && 'Click "Add New Product" to create one.'}
          </Alert>
        ) : (
          <Grid container spacing={3}>
            {paginatedProducts.map((product) => (
              <Grid item xs={12} sm={6} md={3} key={product._id}>
                <Card sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  position: 'relative',
                  '&:hover': { boxShadow: 6 }
                }}>
                  {product.stockQuantity < 5 && (
                    <Chip
                      icon={<Warning />}
                      label="Low Stock"
                      color="warning"
                      size="small"
                      sx={{ position: 'absolute', top: 10, right: 10, zIndex: 1 }}
                    />
                  )}
                  <CardMedia
                    component="img"
                    height="200"
                    image={product.imageUrl || 'https://images.unsplash.com/photo-1509440159596-0249088772ff?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'}
                    alt={product.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" component="h2" noWrap>
                      {product.name}
                    </Typography>
                    <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
                      {product.description.substring(0, 60)}...
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="h6" color="primary" fontWeight={600}>
                        ${product.price.toFixed(2)}
                      </Typography>
                      <Chip 
                        label={product.category} 
                        size="small" 
                        sx={{ bgcolor: '#d49b3b', color: 'white' }}
                      />
                    </Box>
                    <Typography variant="body2" color="textSecondary">
                      Stock: {product.stockQuantity} units
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
                    <Button 
                      size="small" 
                      variant="outlined"
                      onClick={() => navigate(`/products/edit/${product._id}`)}
                    >
                      View Details
                    </Button>
                    {user?.role === 'admin' && (
                      <Box>
                        <IconButton 
                          size="small" 
                          color="error"
                          onClick={() => handleDelete(product._id)}
                        >
                          <Delete />
                        </IconButton>
                      </Box>
                    )}
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Pagination */}
        {filteredProducts.length > itemsPerPage && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination 
              count={Math.ceil(filteredProducts.length / itemsPerPage)} 
              page={page}
              onChange={(e, value) => setPage(value)}
              color="primary"
            />
          </Box>
        )}

        {/* Floating Action Button for Mobile */}
        {user?.role === 'admin' && (
          <Tooltip title="Add Product" placement="left">
            <Fab 
              color="primary" 
              sx={{ position: 'fixed', bottom: 20, right: 20, display: { xs: 'flex', md: 'none' } }}
              onClick={() => navigate('/products/new')}
            >
              <Add />
            </Fab>
          </Tooltip>
        )}
      </Container>
    </Box>
  );
};

export default Products;