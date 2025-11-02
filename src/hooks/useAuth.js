import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

// Login mutation
export const useLogin = () => {
  const navigate = useNavigate();
  const { login: setAuthUser } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, password }) => api.login(email, password),
    onSuccess: (userData) => {
      setAuthUser(userData);
      queryClient.invalidateQueries({ queryKey: ['user'] });
      navigate('/dashboard');
    }
  });
};

// Logout mutation
export const useLogout = () => {
  const navigate = useNavigate();
  const { logout: clearAuthUser } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => api.logout(),
    onSuccess: () => {
      clearAuthUser();
      queryClient.clear();
      navigate('/login');
    }
  });
};

// Get user data query
export const useUserData = () => {
  const { isAuthenticated } = useAuth();

  return useQuery({
    queryKey: ['user'],
    queryFn: () => api.getUserData(),
    enabled: isAuthenticated,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1
  });
};
