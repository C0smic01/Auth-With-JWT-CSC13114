// Mock API service that simulates a backend
const MOCK_DELAY = 800;

// Mock users database
const MOCK_USERS = [
  {
    id: 1,
    email: 'demo@example.com',
    password: 'password123',
    name: 'Demo User'
  }
];

// Mock user data
const MOCK_USER_DATA = {
  id: 1,
  name: 'Demo User',
  email: 'demo@example.com',
  role: 'user',
  joinedAt: '03-11-2025'
};

// Generate mock JWT token
const generateMockToken = (expiresIn) => {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({ 
    sub: '1', 
    email: 'demo@example.com',
    exp: Date.now() + expiresIn 
  }));
  const signature = btoa('mock-signature');
  return `${header}.${payload}.${signature}`;
};

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockAPI = {
  // Login endpoint
  login: async (email, password) => {
    await delay(MOCK_DELAY);
    
    const user = MOCK_USERS.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    return {
      accessToken: generateMockToken(5 * 60 * 1000), // 5 minutes
      refreshToken: generateMockToken(7 * 24 * 60 * 60 * 1000), // 7 days
      user: {
        id: user.id,
        email: user.email,
        name: user.name
      }
    };
  },
  
  // Refresh token endpoint
  refresh: async (refreshToken) => {
    await delay(MOCK_DELAY);
    
    if (!refreshToken || !refreshToken.startsWith('eyJ')) {
      throw new Error('Invalid refresh token');
    }
    
    return {
      accessToken: generateMockToken(5 * 60 * 1000) // 5 minutes
    };
  },
  
  // Get user data endpoint (protected)
  getUserData: async () => {
    await delay(MOCK_DELAY);
    return MOCK_USER_DATA;
  },
  
  // Logout endpoint
  logout: async () => {
    await delay(MOCK_DELAY);
    return { success: true };
  }
};
