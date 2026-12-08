import { Navigate, Outlet } from "react-router";
import { useAuth } from "../auth/AuthContext.jsx";

export default function ProtectedRoute({ allowedRoles }) {
    const { user, authStatus } = useAuth();

    if (authStatus === "loading") {
        return <p>Gebruiker controleren...</p>;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    const hasRole = user.roles.some(role =>
        allowedRoles.includes(role)
    );

    if (!hasRole) {
        return <Navigate to="/projects" replace
         />;
        
    }

    return <Outlet />;
}