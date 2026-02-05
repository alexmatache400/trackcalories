export const API_CONFIG = {
  development: {
    baseURL: 'http://localhost:1337',
    timeout: 5000
  },
  production: {
    baseURL: 'https://your-api.com',
    timeout: 10000
  }
};

export const APP_CONFIG = {
  enableAPI: false, // Set to true when backend is available
  offlineFirst: true,
  autoSync: false
};

export const getCurrentConfig = () => {
  const env = __DEV__ ? 'development' : 'production';
  return {
    ...API_CONFIG[env],
    ...APP_CONFIG
  };
};