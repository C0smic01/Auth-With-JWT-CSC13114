import { useUserData, useLogout } from '../hooks/useAuth';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ROLES, hasAnyRole } from '../utils/rbac';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user: authUser } = useAuth();
  const { data: userData, isLoading, error } = useUserData();
  const logoutMutation = useLogout();
  
  const canAccessAdmin = authUser?.role && hasAnyRole(authUser.role, [ROLES.ADMIN, ROLES.MODERATOR]);

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  if (isLoading) {
    return (
      <div className="dashboard-container">
        <div className="loading-spinner">Loading user data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-container">
        <div className="error-container">
          <p>Error loading user data: {error.message}</p>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <div className="header-buttons">
          {canAccessAdmin && (
            <button 
              onClick={() => navigate('/admin')} 
              className="admin-button"
            >
              🎖️ Admin Panel
            </button>
          )}
          <button 
            onClick={handleLogout} 
            className="logout-button"
            disabled={logoutMutation.isPending}
          >
            {logoutMutation.isPending ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="welcome-card">
          <div className="avatar">
            {authUser?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <h2>Welcome back, {authUser?.name || 'User'}!</h2>
          <p className="welcome-message">
            You have successfully authenticated with JWT tokens.
          </p>
        </div>

        <div className="info-cards">
          <div className="info-card">
            <div className="card-icon">📧</div>
            <h3>Email</h3>
            <p>{userData?.email || authUser?.email}</p>
          </div>

          <div className="info-card">
            <div className="card-icon">👤</div>
            <h3>User ID</h3>
            <p>#{userData?.id || authUser?.id}</p>
          </div>

          <div className="info-card">
            <div className="card-icon">🎭</div>
            <h3>Role</h3>
            <p>{userData?.role || 'User'}</p>
          </div>

          <div className="info-card">
            <div className="card-icon">📅</div>
            <h3>Joined</h3>
            <p>{userData?.joinedAt || 'N/A'}</p>
          </div>
        </div>

        <div className="auth-info">
          <h3>Authentication Info</h3>
          <ul>
            <li>✅ Access token stored in memory</li>
            <li>✅ Refresh token stored in localStorage</li>
            <li>✅ Automatic token refresh on 401 errors</li>
            <li>✅ Protected routes implementation</li>
            <li>✅ React Query for data fetching</li>
            <li>✅ React Hook Form for login validation</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
