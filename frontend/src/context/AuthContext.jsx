import { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

// Set to true for testing without backend
const DEMO_MODE = true;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (DEMO_MODE) {
      // Demo mode: check for saved user
      const savedUser = localStorage.getItem('demoUser');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
      setLoading(false);
    } else if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      loadUser();
    } else {
      setLoading(false);
    }
  }, [token]);

  const loadUser = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/auth/me');
      setUser(response.data);
    } catch (error) {
      console.error('Failed to load user:', error);
      localStorage.removeItem('token');
      setToken(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    if (DEMO_MODE) {
      // Demo login - works with any credentials
      const demoUser = {
        _id: 'demo_' + Date.now(),
        name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
        email: email,
        role: email.includes('admin') ? 'admin' : 'staff'
      };
      
      localStorage.setItem('demoUser', JSON.stringify(demoUser));
      setUser(demoUser);
      toast.success(`Welcome ${demoUser.name}! (Demo Mode)`);
      return true;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });
      
      const { token: newToken, user: userData } = response.data;
      localStorage.setItem('token', newToken);
      setToken(newToken);
      setUser(userData);
      toast.success('Login successful!');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
      return false;
    }
  };

  const register = async (userData) => {
    if (DEMO_MODE) {
      // Demo registration - always successful
      const demoUser = {
        _id: 'demo_' + Date.now(),
        name: userData.name,
        email: userData.email,
        role: userData.role || 'staff'
      };
      
      localStorage.setItem('demoUser', JSON.stringify(demoUser));
      setUser(demoUser);
      toast.success(`Registration successful! Welcome ${demoUser.name}! (Demo Mode)`);
      return true;
    }

    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', userData);
      toast.success('Registration successful! Please login.');
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
      return false;
    }
  };

  const logout = () => {
    if (DEMO_MODE) {
      localStorage.removeItem('demoUser');
    } else {
      localStorage.removeItem('token');
    }
    setToken(null);
    setUser(null);
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};