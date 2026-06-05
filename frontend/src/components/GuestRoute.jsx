import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './ui/LoadingSpinner';

const GuestRoute = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <LoadingSpinner fullPage />;
    }

    if (user?.token) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
};

export default GuestRoute;
