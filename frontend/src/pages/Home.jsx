import React from 'react';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  AppBar,
  Toolbar,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Paper,
  useTheme
} from '@mui/material';
import {
  ShoppingBag,
  Inventory,
  RestaurantMenu,
  TrendingUp,
  Menu as MenuIcon,
  Logout,
  Dashboard,
  Cake,
  Cookie,
  BakeryDining
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/pages/Home.css';
import logo from '../assets/logo.png';

const Home = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const features = [
    {
      title: 'Product Management',
      description: 'Manage your bakery products with ease',
      icon: <Inventory sx={{ fontSize: 40 }} />,
      color: '#d49b3b',
      path: '/products'
    },
    {
      title: 'Order Processing',
      description: 'Handle customer orders efficiently',
      icon: <ShoppingBag sx={{ fontSize: 40 }} />,
      color: '#6b4f3c',
      path: '/orders'
    },
    {
      title: 'Inventory Tracking',
      description: 'Real-time stock management',
      icon: <TrendingUp sx={{ fontSize: 40 }} />,
      color: '#2e7d32',
      path: '/dashboard'
    },
    {
      title: 'Menu Planning',
      description: 'Create and update your menu',
      icon: <RestaurantMenu sx={{ fontSize: 40 }} />,
      color: '#c2185b',
      path: '/products/new'
    }
  ];

  const stats = [
    { label: 'Total Products', value: '24', icon: <Cake /> },
    { label: 'Today\'s Orders', value: '12', icon: <ShoppingBag /> },
    { label: 'Low Stock Items', value: '3', icon: <Inventory /> },
    { label: 'Categories', value: '6', icon: <BakeryDining /> }
  ];

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" sx={{ background: 'linear-gradient(45deg, #d49b3b 30%, #b37b2e 90%)' }}>
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          
          {/* Logo in AppBar */}
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <img 
              src={logo} 
              alt="Layers of Joy" 
              style={{ 
                height: 40,
                width: 'auto',
                marginRight: 10
              }} 
            />
            <Typography variant="h6" component="div" sx={{ fontWeight: 600 }}>
              Layers Of Joy Bakery
            </Typography>
          </Box>
          
          <div>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleMenu}
              color="inherit"
            >
              <Avatar sx={{ bgcolor: '#6b4f3c' }}>
                {user?.name?.charAt(0) || 'U'}
              </Avatar>
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={() => { handleClose(); navigate('/dashboard'); }}>
                <Dashboard sx={{ mr: 1 }} /> Dashboard
              </MenuItem>
              <MenuItem onClick={() => { handleClose(); logout(); }}>
                <Logout sx={{ mr: 1 }} /> Logout
              </MenuItem>
            </Menu>
          </div>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {/* Welcome Section with Logo */}
        <Paper 
          elevation={3} 
          sx={{ 
            p: 4, 
            mb: 4, 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: 3,
            textAlign: 'center'
          }}
        >
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            mb: 3
          }}>
            <Box sx={{ 
              backgroundColor: 'rgba(255,255,255,0.15)',
              borderRadius: '16px',
              padding: '15px 25px',
              display: 'inline-block'
            }}>
              <img 
                src={logo} 
                alt="Layers of Joy" 
                style={{ 
                  height: 'auto',
                  width: '100%',
                  maxWidth: '250px'
                }} 
              />
            </Box>
          </Box>
          <Typography variant="h3" gutterBottom fontWeight={600}>
            Welcome back, {user?.name}! 👋
          </Typography>
          <Typography variant="h6">
            Manage your bakery business efficiently with our comprehensive tools.
          </Typography>
        </Paper>

        {/* Stats Section */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card sx={{ 
                textAlign: 'center', 
                py: 2,
                transition: 'transform 0.2s',
                '&:hover': { transform: 'scale(1.05)' }
              }}>
                <CardContent>
                  <Box sx={{ color: theme.palette.primary.main, mb: 1 }}>
                    {stat.icon}
                  </Box>
                  <Typography variant="h4" color="primary" fontWeight={600}>
                    {stat.value}
                  </Typography>
                  <Typography color="textSecondary">
                    {stat.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Features Section */}
        <Typography variant="h4" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
          Quick Actions
        </Typography>
        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card 
                sx={{ 
                  height: '100%',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  '&:hover': { 
                    transform: 'translateY(-8px)',
                    boxShadow: theme.shadows[10]
                  }
                }}
                onClick={() => navigate(feature.path)}
              >
                <CardContent sx={{ textAlign: 'center' }}>
                  <Box sx={{ color: feature.color, mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom fontWeight={600}>
                    {feature.title}
                  </Typography>
                  <Typography color="textSecondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Recent Activity Section */}
        <Typography variant="h4" sx={{ mt: 6, mb: 3, fontWeight: 600 }}>
          Recent Orders
        </Typography>
        <Grid container spacing={3}>
          {[1, 2, 3].map((item) => (
            <Grid item xs={12} key={item}>
              <Card>
                <CardContent>
                  <Grid container alignItems="center" spacing={2}>
                    <Grid item xs={12} sm={2}>
                      <Typography variant="body2" color="textSecondary">
                        Order #ORD-2401-{item}
                      </Typography>
                    </Grid>
                    <Grid item xs={12} sm={2}>
                      <Typography>John Doe</Typography>
                    </Grid>
                    <Grid item xs={12} sm={2}>
                      <Typography color="textSecondary">$45.50</Typography>
                    </Grid>
                    <Grid item xs={12} sm={2}>
                      <Box sx={{ 
                        bgcolor: '#4caf50',
                        color: 'white',
                        p: 1,
                        borderRadius: 2,
                        textAlign: 'center',
                        width: 'fit-content'
                      }}>
                        Completed
                      </Box>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                      <Button 
                        variant="outlined" 
                        size="small"
                        onClick={() => navigate('/orders')}
                      >
                        View Details
                      </Button>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Home;