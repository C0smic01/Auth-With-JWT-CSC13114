// Role definitions
export const ROLES = {
  ADMIN: 'admin',
  USER: 'user',
  GUEST: 'guest',
  MODERATOR: 'moderator'
};

// Permission definitions
export const PERMISSIONS = {
  VIEW_DASHBOARD: 'view_dashboard',
  VIEW_USERS: 'view_users',
  EDIT_USERS: 'edit_users',
  DELETE_USERS: 'delete_users',
  VIEW_SETTINGS: 'view_settings',
  EDIT_SETTINGS: 'edit_settings',
  VIEW_REPORTS: 'view_reports',
  MODERATE_CONTENT: 'moderate_content'
};

// Role-to-permissions mapping
export const ROLE_PERMISSIONS = {
  [ROLES.ADMIN]: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_USERS,
    PERMISSIONS.EDIT_USERS,
    PERMISSIONS.DELETE_USERS,
    PERMISSIONS.VIEW_SETTINGS,
    PERMISSIONS.EDIT_SETTINGS,
    PERMISSIONS.VIEW_REPORTS,
    PERMISSIONS.MODERATE_CONTENT
  ],
  [ROLES.MODERATOR]: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_USERS,
    PERMISSIONS.MODERATE_CONTENT,
    PERMISSIONS.VIEW_REPORTS
  ],
  [ROLES.USER]: [
    PERMISSIONS.VIEW_DASHBOARD
  ],
  [ROLES.GUEST]: []
};

// Check if user has specific role
export const hasRole = (userRole, requiredRole) => {
  return userRole === requiredRole;
};

// Check if user has any of the required roles
export const hasAnyRole = (userRole, requiredRoles = []) => {
  return requiredRoles.includes(userRole);
};

// Check if user has all required roles
export const hasAllRoles = (userRole, requiredRoles = []) => {
  // For single role system, user must match all required roles
  return requiredRoles.every(role => role === userRole);
};

// Check if user has specific permission
export const hasPermission = (userRole, permission) => {
  const permissions = ROLE_PERMISSIONS[userRole] || [];
  return permissions.includes(permission);
};

// Check if user has any of the required permissions
export const hasAnyPermission = (userRole, requiredPermissions = []) => {
  const permissions = ROLE_PERMISSIONS[userRole] || [];
  return requiredPermissions.some(permission => permissions.includes(permission));
};

// Check if user has all required permissions
export const hasAllPermissions = (userRole, requiredPermissions = []) => {
  const permissions = ROLE_PERMISSIONS[userRole] || [];
  return requiredPermissions.every(permission => permissions.includes(permission));
};

// Get all permissions for a role
export const getPermissionsForRole = (role) => {
  return ROLE_PERMISSIONS[role] || [];
};
