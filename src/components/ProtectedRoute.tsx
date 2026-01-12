import { useEffect } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { useLoadUserQuery } from "../services/api";
import Loading from "./Loading";
import { NotificationProvider } from "../context/NotificationContext";
import Cookies from 'js-cookie';

const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles: string[] }) => {
    const { data: response, isLoading, error } = useLoadUserQuery({});
    const navigate = useNavigate();
    const user = response?.data?.user;

    useEffect(() => {
        if (!isLoading && user) {
            const userRole = user.role?.name || user.role;
            if (!allowedRoles.includes(userRole)) {
                navigate('/unauthorized');
            }
        }
    }, [isLoading, user, allowedRoles, navigate]);

    if (isLoading) {
        return <Loading />;
    }

    if (error || !user) {
        return <Navigate to="/login" replace />;
    }

    const userRole = user.role?.name || user.role;
    if (!allowedRoles.includes(userRole)) {
        return <Navigate to="/unauthorized" replace />;
    }

    const token = Cookies.get('visitor_mgmt_session');
    const userId = user.id || user._id;

    return (
        <NotificationProvider token={token} userId={userId}>
            {children}
        </NotificationProvider>
    );
};

export default ProtectedRoute;