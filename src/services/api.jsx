import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000';

// Function to generate a simple token (for demonstration purposes)
const generateToken = (user) => {
  return btoa(JSON.stringify({ 
    id: user.id, 
    email: user.email, 
    user_type: user.user_type,
    full_name: user.full_name,
    phone: user.phone,
    role: user.role
  }));
};

export const api = {
  async getUsers() {
    try {
      const response = await axios.get(`${API_BASE_URL}/users`);
      return response.data;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  },

  async getUserById(id) {
    try {
      const response = await axios.get(`${API_BASE_URL}/users/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching user with id ${id}:`, error);
      throw error;
    }
  },

  async login(email, password) {
    try {
      // Fetch all users (in a real app, you'd have a proper backend to handle authentication)
      const response = await axios.get(`${API_BASE_URL}/users`);
      const users = response.data;

      // Find the user with matching email and password
      const user = users.find(u => u.email === email && u.password === password);

      if (user) {
        // Generate a token
        const token = generateToken(user);
        
        // Store the token in localStorage
        localStorage.setItem('authToken', token);

        // Return the user object (without the password)
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  // Method to get the current user based on the stored token
  getCurrentUser() {
    const token = localStorage.getItem('authToken');
    if (token) {
      try {
        return JSON.parse(atob(token));
      } catch (error) {
        console.error('Error parsing token:', error);
        return null;
      }
    }
    return null;
  },

  async logout() {
    localStorage.removeItem('authToken');
  },
};