import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { hasAnyRole, hasPermission } from '../utils/rbac';

const RoleProtectedRoute = ({ 
  children, 
  requiredRoles = [], 
  requiredPermission = null,
  fallbackPath = '/unauthorized' 
}) => {
  const { isAuthenticated, isLoading, user } = useAuth();

  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <p>Loading...</p>
      </div>
    );
  }

  // Check authentication first
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check role-based access
  const userRole = user?.role || 'guest';

  // If required roles are specified, check if user has any of them
  if (requiredRoles.length > 0 && !hasAnyRole(userRole, requiredRoles)) {
    return <Navigate to={fallbackPath} replace />;
  }

  // If required permission is specified, check if user has it
  if (requiredPermission && !hasPermission(userRole, requiredPermission)) {
    return <Navigate to={fallbackPath} replace />;
  }

  return children;
};

export default RoleProtectedRoute;
