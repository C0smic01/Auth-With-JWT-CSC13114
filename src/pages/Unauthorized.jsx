import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Unauthorized.css';

const Unauthorized = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="unauthorized-container">
      <div className="unauthorized-card">
        <div className="icon-container">
          <span className="icon">🚫</span>
        </div>
        <h1>Access Denied</h1>
        <p className="message">
          You don't have permission to access this page.
        </p>
        {user && (
          <p className="role-info">
            Your current role: <strong>{user.role || 'user'}</strong>
          </p>
        )}
        <div className="button-group">
          <button onClick={() => navigate('/dashboard')} className="primary-button">
            Go to Dashboard
          </button>
          <button onClick={() => navigate(-1)} className="secondary-button">
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
