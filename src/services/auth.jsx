import { api } from './api';

export const auth = {
  async login(email, password) {
    try {
      const user = await api.login(email, password);
      return user;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  logout() {
    api.logout();
  },

  getCurrentUser() {
    return api.getCurrentUser();
  },

 async updateUserRole(newRole) {
    const currentUser = this.getCurrentUser();
    if (!currentUser) {
      throw new Error('No user logged in');
    }

    try {
      // Fetch the full user data from the API
      const fullUserData = await api.getUserById(currentUser.id);
      
      // Update the user with the new role
      const updatedUser = { ...fullUserData, user_type: newRole };
      
      // Generate a new token with updated data
      const newToken = btoa(JSON.stringify({
        id: updatedUser.id,
        email: updatedUser.email,
        user_type: updatedUser.user_type,
        full_name: updatedUser.full_name,
        phone: updatedUser.phone,
        role: updatedUser.role
      }));
      
      localStorage.setItem('authToken', newToken);
      return updatedUser;
    } catch (error) {
      console.error('Error updating user role:', error);
      throw error;
    }
  },

  isAuthenticated() {
    return !!this.getCurrentUser();
  }
};