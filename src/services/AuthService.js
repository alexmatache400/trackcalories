import StorageService from './StorageService';
import { getCurrentConfig } from '../config/environment';
import apiClient from '../api';

class AuthService {
  constructor() {
    this.config = getCurrentConfig();
  }

  // Local authentication (guest mode)
  async loginGuest(userData = {}) {
    const guestUser = {
      id: 'guest_' + Date.now(),
      email: userData.email || 'guest@local.app',
      username: userData.username || 'Guest User',
      isGuest: true,
      createdAt: new Date().toISOString()
    };

    await StorageService.saveUser(guestUser);
    return { user: guestUser, success: true };
  }

  // API authentication (when backend is available)
  async loginAPI(email, password) {
    if (!this.config.enableAPI) {
      throw new Error('API authentication is disabled');
    }

    try {
      const response = await apiClient.post('/auth/local', { 
        identifier: email, 
        password 
      });

      if (response.data.jwt) {
        await StorageService.saveToken(response.data.jwt);
        await StorageService.saveUser(response.data.user);
        return { 
          user: response.data.user, 
          token: response.data.jwt, 
          success: true 
        };
      }
      
      throw new Error('Invalid response from server');
    } catch (error) {
      console.error('API login failed:', error);
      throw error;
    }
  }

  // Universal login method
  async login(email, password, forceAPI = false) {
    const preferences = await StorageService.getPreferences();
    
    // If skip login is enabled and not forcing API
    if (preferences.skipLogin && !forceAPI) {
      return await this.loginGuest({ email });
    }

    // Try API login if enabled
    if (this.config.enableAPI || forceAPI) {
      try {
        return await this.loginAPI(email, password);
      } catch (error) {
        // Fallback to guest mode if API fails and not forcing
        if (!forceAPI) {
          console.log('API login failed, falling back to guest mode');
          return await this.loginGuest({ email });
        }
        throw error;
      }
    }

    // Default to guest mode
    return await this.loginGuest({ email });
  }

  async logout() {
    await StorageService.removeUser();
    await StorageService.removeToken();
    return { success: true };
  }

  async getCurrentUser() {
    return await StorageService.getUser();
  }

  async isAuthenticated() {
    const user = await StorageService.getUser();
    return !!user;
  }

  async refreshToken() {
    if (!this.config.enableAPI) {
      return false;
    }

    try {
      const token = await StorageService.getToken();
      if (!token) return false;

      // Try to get user info to validate token
      const response = await apiClient.get('/users/me');
      if (response.data) {
        await StorageService.saveUser(response.data);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Token refresh failed:', error);
      return false;
    }
  }
}

export default new AuthService();