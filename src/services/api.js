import { mockAPI } from './mockAPI';
import { setAccessToken, setRefreshToken, clearTokens } from './axios';

// API service that uses mock API
// In a real app, you would use axios to make real HTTP requests
export const api = {
  login: async (email, password) => {
    const response = await mockAPI.login(email, password);
    
    // Store tokens
    setAccessToken(response.accessToken);
    setRefreshToken(response.refreshToken);
    
    return response.user;
  },

  logout: async () => {
    await mockAPI.logout();
    clearTokens();
  },

  getUserData: async () => {
    return await mockAPI.getUserData();
  },

  refreshToken: async () => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) {
      throw new Error('No refresh token');
    }
    
    const response = await mockAPI.refresh(refreshToken);
    setAccessToken(response.accessToken);
    return response;
  }
};
