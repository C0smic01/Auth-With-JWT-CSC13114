import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PERMISSIONS, hasPermission } from '../utils/rbac';
import './AdminPage.css';

const AdminPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const userPermissions = user?.role ? 
    Object.values(PERMISSIONS).filter(permission => 
      hasPermission(user.role, permission)
    ) : [];

  return (
    <div className="admin-container">
      <div className="admin-header">
        <h1>Admin Panel</h1>
        <button onClick={() => navigate('/dashboard')} className="back-button">
          ← Back to Dashboard
        </button>
      </div>

      <div className="admin-content">
        <div className="welcome-section">
          <h2>🎖️ Admin Access Granted</h2>
          <p>Welcome to the admin panel, {user?.name}!</p>
        </div>

        <div className="permissions-section">
          <h3>Your Permissions</h3>
          <div className="permissions-grid">
            {userPermissions.map((permission) => (
              <div key={permission} className="permission-card">
                <span className="check-icon">✓</span>
                <span className="permission-name">
                  {permission.replace(/_/g, ' ').toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-actions">
          <h3>Admin Actions</h3>
          <div className="actions-grid">
            {hasPermission(user?.role, PERMISSIONS.VIEW_USERS) && (
              <div className="action-card">
                <span className="action-icon">👥</span>
                <h4>Manage Users</h4>
                <p>View and manage all users</p>
              </div>
            )}
            
            {hasPermission(user?.role, PERMISSIONS.EDIT_SETTINGS) && (
              <div className="action-card">
                <span className="action-icon">⚙️</span>
                <h4>System Settings</h4>
                <p>Configure system settings</p>
              </div>
            )}
            
            {hasPermission(user?.role, PERMISSIONS.VIEW_REPORTS) && (
              <div className="action-card">
                <span className="action-icon">📊</span>
                <h4>View Reports</h4>
                <p>Access analytics and reports</p>
              </div>
            )}
            
            {hasPermission(user?.role, PERMISSIONS.MODERATE_CONTENT) && (
              <div className="action-card">
                <span className="action-icon">🛡️</span>
                <h4>Moderate Content</h4>
                <p>Review and moderate content</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
