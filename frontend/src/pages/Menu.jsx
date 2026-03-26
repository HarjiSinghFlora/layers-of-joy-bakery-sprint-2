import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  List,
  ListItem,
  ListItemText,
  Tabs,
  Tab,
  Paper,
  IconButton
} from '@mui/material';
import {
  Close as CloseIcon,
  AddShoppingCart as CartIcon,
  Info as InfoIcon
} from '@mui/icons-material';
import { menuData } from '../data/menuData';
import logo from '../assets/logo.png';

// Tab Panel Component
function TabPanel({ children, value, index }) {
  return (
    <div hidden={value !== index}>
      {value === index && (
        <Box sx={{ py: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

// Cake Card Component
function CakeCard({ cake, onViewDetails }) {
  const [selectedSize, setSelectedSize] = useState(cake.sizes ? Object.keys(cake.sizes)[0] : null);
  const price = cake.sizes ? cake.sizes[selectedSize] : cake.price;

  return (
    <Card sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      transition: 'transform 0.3s, box-shadow 0.3s',
      '&:hover': {
        transform: 'translateY(-8px)',
        boxShadow: '0 12px 24px rgba(0,0,0,0.15)'
      }
    }}>
      <CardMedia
        component="img"
        height="200"
        image={cake.image || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'}
        alt={cake.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom fontWeight={600}>
          {cake.name}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {cake.description || 'Delicious bakery item made with love'}
        </Typography>
        
        {cake.sizes && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="caption" color="primary" fontWeight={600}>
              Select Size:
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mt: 1, flexWrap: 'wrap' }}>
              {Object.keys(cake.sizes).map((size) => (
                <Chip
                  key={size}
                  label={size}
                  size="small"
                  onClick={() => setSelectedSize(size)}
                  color={selectedSize === size ? 'primary' : 'default'}
                  variant={selectedSize === size ? 'filled' : 'outlined'}
                  sx={{ cursor: 'pointer' }}
                />
              ))}
            </Box>
          </Box>
        )}
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
          <Typography variant="h5" color="primary" fontWeight={700}>
            ${price?.toFixed(2)}
          </Typography>
          <Button
            size="small"
            variant="outlined"
            startIcon={<InfoIcon />}
            onClick={() => onViewDetails(cake, selectedSize)}
          >
            Details
          </Button>
        </Box>
      </CardContent>
    </Card>
  );
}

// Simple Item Card for non-cake items
function SimpleItemCard({ item }) {
  return (
    <Card sx={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      p: 2,
      transition: 'transform 0.2s',
      '&:hover': {
        transform: 'translateX(8px)',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
      }
    }}>
      <Box>
        <Typography variant="h6" fontWeight={600}>
          {item.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {item.category}
        </Typography>
      </Box>
      <Typography variant="h6" color="primary" fontWeight={700}>
        ${item.price?.toFixed(2)}
      </Typography>
    </Card>
  );
}

function Menu() {
  const [tabValue, setTabValue] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleViewDetails = (item, selectedSize) => {
    setSelectedItem({ ...item, selectedSize });
    setDialogOpen(true);
  };

  const categories = [
    { label: 'Fusion Cakes', value: 0, data: menuData.fusionCakes },
    { label: 'Non-Fusion Cakes', value: 1, data: menuData.nonFusionCakes },
    { label: 'Milkcakes', value: 2, data: menuData.milkcakes },
    { label: 'Cupcakes', value: 3, data: menuData.cupcakes },
    { label: 'Muffins', value: 4, data: menuData.muffins },
    { label: 'Patties', value: 5, data: menuData.patties },
  ];

  return (
    <Box sx={{ bgcolor: '#fef9f0', minHeight: '100vh' }}>
      {/* Hero Section with Logo */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #d49b3b 0%, #b37b2e 100%)',
        color: 'white',
        py: 8,
        textAlign: 'center'
      }}>
        <Container maxWidth="lg">
          {/* Logo Container */}
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            mb: 4
          }}>
            <Box sx={{ 
              backgroundColor: 'rgba(255,255,255,0.15)',
              borderRadius: '20px',
              padding: '20px 30px',
              display: 'inline-block'
            }}>
              <img 
                src={logo} 
                alt="Layers of Joy Bakery" 
                style={{ 
                  height: 'auto',
                  maxWidth: '280px',
                  width: '100%'
                }} 
              />
            </Box>
          </Box>
          <Typography variant="h2" component="h1" gutterBottom fontWeight={700} sx={{ fontSize: { xs: '1.8rem', md: '2.5rem' } }}>
            Our Delicious Menu
          </Typography>
          <Typography variant="h6" sx={{ opacity: 0.9, maxWidth: 600, mx: 'auto' }}>
            Experience the perfect blend of traditional Indian flavors and modern baking
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Tabs */}
        <Paper sx={{ borderRadius: 4, overflow: 'hidden', mb: 4 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                py: 2,
                fontSize: '1rem',
                fontWeight: 600,
              },
              '& .Mui-selected': {
                color: '#d49b3b',
              },
              '& .MuiTabs-indicator': {
                backgroundColor: '#d49b3b',
                height: 3,
              },
            }}
          >
            {categories.map((cat) => (
              <Tab key={cat.value} label={cat.label} />
            ))}
          </Tabs>
        </Paper>

        {/* Tab Panels */}
        {categories.map((category) => (
          <TabPanel key={category.value} value={tabValue} index={category.value}>
            <Grid container spacing={3}>
              {category.data.map((item) => (
                <Grid item xs={12} sm={6} md={4} key={item.id}>
                  {item.sizes ? (
                    <CakeCard cake={item} onViewDetails={handleViewDetails} />
                  ) : (
                    <SimpleItemCard item={item} />
                  )}
                </Grid>
              ))}
            </Grid>
          </TabPanel>
        ))}

        {/* Special Note */}
        <Box sx={{ mt: 6, textAlign: 'center', p: 4, bgcolor: '#fff3e0', borderRadius: 4 }}>
          <Typography variant="h5" gutterBottom fontWeight={600} color="primary">
            🎂 Custom Orders Welcome!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            We also make Tier Cakes, Customized Cakes, Slab Cakes & Letter Cakes
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Contact us for special occasions and bulk orders
          </Typography>
        </Box>
      </Container>

      {/* Details Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        {selectedItem && (
          <>
            <DialogTitle sx={{ bgcolor: '#d49b3b', color: 'white' }}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                {selectedItem.name}
                <IconButton onClick={() => setDialogOpen(false)} sx={{ color: 'white' }}>
                  <CloseIcon />
                </IconButton>
              </Box>
            </DialogTitle>
            <DialogContent dividers>
              <Typography variant="body1" paragraph>
                {selectedItem.description || 'A delicious treat from Layers of Joy Bakery'}
              </Typography>
              
              {selectedItem.sizes && (
                <>
                  <Typography variant="subtitle1" fontWeight={600} gutterBottom>
                    Available Sizes & Prices:
                  </Typography>
                  <List dense>
                    {Object.entries(selectedItem.sizes).map(([size, price]) => (
                      <ListItem key={size}>
                        <ListItemText 
                          primary={`${size} Cake`}
                          secondary={`Perfect for ${size === '6"' ? '2-4' : size === '8"' ? '4-6' : size === '9"' ? '6-8' : size === '10"' ? '8-12' : '12-16'} people`}
                        />
                        <Typography variant="h6" color="primary">
                          ${price}
                        </Typography>
                      </ListItem>
                    ))}
                  </List>
                </>
              )}
              
              {selectedItem.price && (
                <Typography variant="h5" color="primary" textAlign="center" sx={{ mt: 2 }}>
                  ${selectedItem.price.toFixed(2)}
                </Typography>
              )}
            </DialogContent>
            <DialogActions sx={{ p: 2 }}>
              <Button variant="contained" fullWidth startIcon={<CartIcon />}>
                Add to Order
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
}

export default Menu;