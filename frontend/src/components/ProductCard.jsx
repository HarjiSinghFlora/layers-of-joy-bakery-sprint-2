import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  IconButton,
  Chip,
  Box
} from '@mui/material';
import { Edit, Delete, Warning } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/components/ProductCard.css';

const ProductCard = ({ product, onDelete }) => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <Card sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      position: 'relative',
      transition: 'transform 0.2s, box-shadow 0.2s',
      '&:hover': { 
        transform: 'translateY(-4px)',
        boxShadow: 6 
      }
    }}>
      {product.stockQuantity < 5 && (
        <Chip
          icon={<Warning />}
          label={`Only ${product.stockQuantity} left`}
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
        
        <Typography variant="body2" color="textSecondary" sx={{ mb: 1, height: 40, overflow: 'hidden' }}>
          {product.description}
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
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="textSecondary">
            Stock: {product.stockQuantity} units
          </Typography>
          {!product.isAvailable && (
            <Chip label="Unavailable" size="small" color="error" />
          )}
        </Box>
      </CardContent>
      
      <CardActions sx={{ justifyContent: 'space-between', p: 2, pt: 0 }}>
        <Button 
          size="small" 
          variant="outlined"
          onClick={() => navigate(`/products/edit/${product._id}`)}
          fullWidth={!user?.role === 'admin'}
        >
          View Details
        </Button>
        
        {user?.role === 'admin' && (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton 
              size="small" 
              color="primary"
              onClick={() => navigate(`/products/edit/${product._id}`)}
            >
              <Edit />
            </IconButton>
            <IconButton 
              size="small" 
              color="error"
              onClick={() => onDelete(product._id)}
            >
              <Delete />
            </IconButton>
          </Box>
        )}
      </CardActions>
    </Card>
  );
};

export default ProductCard;