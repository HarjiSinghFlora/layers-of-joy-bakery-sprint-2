import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  IconButton,
  Collapse,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import {
  ExpandMore,
  ExpandLess
} from '@mui/icons-material';
import '../styles/components/OrderCard.css';

const statusColors = {
  pending: 'warning',
  confirmed: 'info',
  preparing: 'primary',
  ready: 'success',
  completed: 'success',
  cancelled: 'error'
};

const OrderCard = ({ order }) => {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="h6" fontWeight={600}>
              {order.orderNumber}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              {order.customerName} • {order.customerEmail}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Chip 
              label={order.status.toUpperCase()} 
              color={statusColors[order.status]}
              size="small"
            />
            <Typography variant="h6" color="primary" fontWeight={600}>
              ${order.total.toFixed(2)}
            </Typography>
            <IconButton size="small" onClick={() => setExpanded(!expanded)}>
              {expanded ? <ExpandLess /> : <ExpandMore />}
            </IconButton>
          </Box>
        </Box>

        <Box sx={{ display: 'flex', gap: 4, mt: 1 }}>
          <Typography variant="body2">
            <strong>Order Date:</strong> {new Date(order.orderDate).toLocaleDateString()}
          </Typography>
          <Typography variant="body2">
            <strong>Pickup Date:</strong> {new Date(order.pickupDate).toLocaleDateString()}
          </Typography>
          <Typography variant="body2">
            <strong>Items:</strong> {order.items.length}
          </Typography>
        </Box>

        <Collapse in={expanded} timeout="auto" unmountOnExit>
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Order Items:
            </Typography>
            <TableContainer component={Paper} variant="outlined">
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Product</TableCell>
                    <TableCell align="right">Price</TableCell>
                    <TableCell align="right">Quantity</TableCell>
                    <TableCell align="right">Subtotal</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {order.items.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>{item.product.name}</TableCell>
                      <TableCell align="right">${item.priceAtTime.toFixed(2)}</TableCell>
                      <TableCell align="right">{item.quantity}</TableCell>
                      <TableCell align="right">
                        ${(item.priceAtTime * item.quantity).toFixed(2)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Collapse>
      </CardContent>
    </Card>
  );
};

export default OrderCard;