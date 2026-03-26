// Form validation helpers
export const validateProduct = (product) => {
  const errors = {};

  if (!product.name?.trim()) {
    errors.name = 'Product name is required';
  }

  if (!product.description?.trim()) {
    errors.description = 'Description is required';
  }

  if (!product.price) {
    errors.price = 'Price is required';
  } else if (product.price <= 0) {
    errors.price = 'Price must be greater than 0';
  }

  if (!product.category) {
    errors.category = 'Category is required';
  }

  if (product.stockQuantity === undefined || product.stockQuantity === '') {
    errors.stockQuantity = 'Stock quantity is required';
  } else if (product.stockQuantity < 0) {
    errors.stockQuantity = 'Stock quantity cannot be negative';
  }

  return errors;
};

export const validateOrder = (order) => {
  const errors = {};

  if (!order.customerName?.trim()) {
    errors.customerName = 'Customer name is required';
  }

  if (!order.customerEmail?.trim()) {
    errors.customerEmail = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(order.customerEmail)) {
    errors.customerEmail = 'Email is invalid';
  }

  if (!order.customerPhone?.trim()) {
    errors.customerPhone = 'Phone number is required';
  }

  if (!order.items || order.items.length === 0) {
    errors.items = 'At least one item is required';
  }

  if (!order.pickupDate) {
    errors.pickupDate = 'Pickup date is required';
  }

  return errors;
};

export const validateLogin = (data) => {
  const errors = {};

  if (!data.email?.trim()) {
    errors.email = 'Email is required';
  }

  if (!data.password) {
    errors.password = 'Password is required';
  }

  return errors;
};

export const validateRegister = (data) => {
  const errors = {};

  if (!data.name?.trim()) {
    errors.name = 'Name is required';
  }

  if (!data.email?.trim()) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(data.email)) {
    errors.email = 'Email is invalid';
  }

  if (!data.password) {
    errors.password = 'Password is required';
  } else if (data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (data.password !== data.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match';
  }

  return errors;
};