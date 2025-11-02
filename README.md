# React JWT Authentication App

A complete React single-page application implementing secure authentication using JWT access tokens and refresh tokens. Built with React, Vite, Axios, React Query, and React Hook Form.

## 🌟 Features

- ✅ **JWT Authentication** - Access and refresh token implementation
- ✅ **Axios Interceptors** - Automatic token refresh on 401 errors
- ✅ **React Query** - Server state management and data fetching
- ✅ **React Hook Form** - Form validation and error handling
- ✅ **Protected Routes** - Route guards for authenticated users
- ✅ **Mock API** - Built-in mock backend for testing
- ✅ **Modern UI** - Clean and responsive design
- ✅ **Token Management** - Access token in memory, refresh token in localStorage

## 🛠️ Technologies

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Axios** - HTTP client with interceptors
- **@tanstack/react-query** - Server state management
- **React Hook Form** - Form handling and validation

## 📋 Requirements

- Node.js 16+ and npm/yarn/pnpm

## 🚀 Getting Started

### Installation

1. **Navigate to the project directory:**
   ```bash
   cd react-jwt-auth
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

### Running the Application

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

### Demo Credentials

Use these credentials to log in:
- **Email:** demo@example.com
- **Password:** password123

## 📁 Project Structure

```
react-jwt-auth/
├── src/
│   ├── components/
│   │   └── ProtectedRoute.jsx      # Route guard component
│   ├── context/
│   │   └── AuthContext.jsx         # Authentication context
│   ├── hooks/
│   │   └── useAuth.js              # Custom auth hooks with React Query
│   ├── pages/
│   │   ├── Login.jsx               # Login page with React Hook Form
│   │   ├── Login.css               # Login page styles
│   │   ├── Dashboard.jsx           # Protected dashboard page
│   │   └── Dashboard.css           # Dashboard styles
│   ├── services/
│   │   ├── mockAPI.js              # Mock backend API
│   │   ├── axios.js                # Axios instance with interceptors
│   │   └── api.js                  # API service layer
│   ├── App.jsx                     # Main app component with routing
│   ├── App.css                     # Global styles
│   └── main.jsx                    # Application entry point
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 🔐 Authentication Flow

1. **Login Process:**
   - User submits credentials via React Hook Form
   - Form validation runs before submission
   - API returns access token (5 min expiry) and refresh token (7 days)
   - Access token stored in memory
   - Refresh token stored in localStorage
   - User redirected to dashboard

2. **API Requests:**
   - Axios interceptor attaches access token to all requests
   - On 401 error, automatically attempts token refresh
   - If refresh succeeds, retries original request
   - If refresh fails, clears tokens and redirects to login

3. **Logout Process:**
   - Clears both tokens from memory and localStorage
   - Invalidates React Query cache
   - Redirects to login page

## 🎯 Key Implementation Details

### Token Management
- **Access Token:** Stored in memory (module-level variable) for security
- **Refresh Token:** Stored in localStorage for persistence
- **Automatic Refresh:** Axios interceptor handles token refresh transparently

### React Query Integration
- `useMutation` for login/logout actions
- `useQuery` for fetching user data
- Automatic cache invalidation on authentication state changes

### React Hook Form Validation
- Email format validation
- Password length validation
- Real-time error messages
- Form state management

### Protected Routes
- Route guard checks authentication status
- Redirects unauthenticated users to login
- Loading state during authentication check

## 🧪 Mock API

The app includes a built-in mock API that simulates:
- User authentication
- Token generation
- Protected endpoints
- Token refresh

This allows the app to work without a real backend.

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### Deploy to Hosting Platforms

**Netlify:**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy --prod
```

**Vercel:**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

**Other platforms:** Upload the `dist/` folder to any static hosting service (GitHub Pages, Firebase Hosting, etc.)

## 📝 Assignment Requirements Checklist

- ✅ Authentication flow with login/logout
- ✅ JWT access and refresh tokens
- ✅ Token management (memory + localStorage)
- ✅ Axios configuration with interceptors
- ✅ Automatic token refresh on 401
- ✅ React Query for mutations and queries
- ✅ React Hook Form with validation
- ✅ Protected routes implementation
- ✅ Error handling and user feedback
- ✅ Clean UI with login and dashboard pages
- ✅ Mock API for testing
- ✅ Public hosting ready

## 🔧 Customization

### Connect to Real Backend

Replace the mock API in `src/services/api.js`:

```javascript
import axiosInstance from './axios';

export const api = {
  login: async (email, password) => {
    const response = await axiosInstance.post('/auth/login', { email, password });
    setAccessToken(response.data.accessToken);
    setRefreshToken(response.data.refreshToken);
    return response.data.user;
  },
  // ... other endpoints
};
```

Update the base URL in `src/services/axios.js`:

```javascript
const axiosInstance = axios.create({
  baseURL: 'https://your-api.com/api',
});
```

## 📄 License

MIT License - feel free to use this project for learning purposes.

## 🤝 Contributing

This is an educational project. Feel free to fork and modify as needed!

---

**Built with ❤️ for learning React authentication patterns**
