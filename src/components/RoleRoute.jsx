import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import LoadingSpinner from './LoadingSpinner';

function RoleRoute({ allowedRoles }) {
  const { role, active, loading, logout } = useAuth();
  const location = useLocation();

  const unauthorized = !active || !allowedRoles.includes(role);

  useEffect(() => {
    if (loading || !unauthorized) return;
    Promise.resolve(logout?.()).catch((error) => console.error('Logout failed:', error));
  }, [loading, unauthorized, logout]);

  if (loading) return <LoadingSpinner />;
  if (unauthorized) return <Navigate to='/admin/login' replace state={{ from: location, reason: 'unauthorized' }} />;

  return <Outlet />;
}

export default RoleRoute;
