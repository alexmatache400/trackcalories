import AsyncStorage from '@react-native-async-storage/async-storage';

class StorageService {
  // User data
  async saveUser(userData) {
    try {
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      return true;
    } catch (error) {
      console.error('Error saving user:', error);
      return false;
    }
  }

  async getUser() {
    try {
      const userData = await AsyncStorage.getItem('user');
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Error getting user:', error);
      return null;
    }
  }

  async removeUser() {
    try {
      await AsyncStorage.removeItem('user');
      await AsyncStorage.removeItem('jwtToken');
      return true;
    } catch (error) {
      console.error('Error removing user:', error);
      return false;
    }
  }

  // Calculation history
  async saveCalculation(calculation) {
    try {
      const calculations = await this.getCalculations();
      const newCalculation = {
        ...calculation,
        id: Date.now().toString(),
        timestamp: new Date().toISOString()
      };
      calculations.push(newCalculation);
      await AsyncStorage.setItem('calculations', JSON.stringify(calculations));
      return newCalculation;
    } catch (error) {
      console.error('Error saving calculation:', error);
      return null;
    }
  }

  async getCalculations() {
    try {
      const calculations = await AsyncStorage.getItem('calculations');
      return calculations ? JSON.parse(calculations) : [];
    } catch (error) {
      console.error('Error getting calculations:', error);
      return [];
    }
  }

  async removeCalculation(id) {
    try {
      const calculations = await this.getCalculations();
      const filtered = calculations.filter(calc => calc.id !== id);
      await AsyncStorage.setItem('calculations', JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error removing calculation:', error);
      return false;
    }
  }

  // App preferences
  async savePreferences(preferences) {
    try {
      await AsyncStorage.setItem('preferences', JSON.stringify(preferences));
      return true;
    } catch (error) {
      console.error('Error saving preferences:', error);
      return false;
    }
  }

  async getPreferences() {
    try {
      const preferences = await AsyncStorage.getItem('preferences');
      return preferences ? JSON.parse(preferences) : {
        skipLogin: true,
        units: 'metric',
        language: 'ro'
      };
    } catch (error) {
      console.error('Error getting preferences:', error);
      return {
        skipLogin: true,
        units: 'metric',
        language: 'ro'
      };
    }
  }

  // JWT Token
  async saveToken(token) {
    try {
      await AsyncStorage.setItem('jwtToken', token);
      return true;
    } catch (error) {
      console.error('Error saving token:', error);
      return false;
    }
  }

  async getToken() {
    try {
      return await AsyncStorage.getItem('jwtToken');
    } catch (error) {
      console.error('Error getting token:', error);
      return null;
    }
  }

  async removeToken() {
    try {
      await AsyncStorage.removeItem('jwtToken');
      return true;
    } catch (error) {
      console.error('Error removing token:', error);
      return false;
    }
  }
}

export default new StorageService();