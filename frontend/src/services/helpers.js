// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

// Format date
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
};

// Calculate order total
export const calculateOrderTotal = (items) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.13;
  return {
    subtotal,
    tax,
    total: subtotal + tax
  };
};

// Get status color
export const getStatusColor = (status) => {
  const colors = {
    pending: 'warning',
    confirmed: 'info',
    preparing: 'primary',
    ready: 'success',
    completed: 'success',
    cancelled: 'error'
  };
  return colors[status] || 'default';
};

// Truncate text
export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Generate random color
export const getRandomColor = (seed) => {
  const colors = ['#d49b3b', '#6b4f3c', '#2e7d32', '#c2185b', '#1976d2', '#7b1fa2'];
  const index = seed ? seed.charCodeAt(0) % colors.length : Math.floor(Math.random() * colors.length);
  return colors[index];
};

// Group by category
export const groupByCategory = (products) => {
  return products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = [];
    }
    acc[product.category].push(product);
    return acc;
  }, {});
};

// Get low stock products
export const getLowStockProducts = (products, threshold = 5) => {
  return products.filter(product => product.stockQuantity <= threshold);
};

// Calculate inventory value
export const calculateInventoryValue = (products) => {
  return products.reduce((total, product) => {
    return total + (product.price * product.stockQuantity);
  }, 0);
};