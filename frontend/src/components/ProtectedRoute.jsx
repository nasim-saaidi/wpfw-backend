import { Outlet, Navigate } from "react-router";
import { useAuth } from "../auth/AuthContext.jsx";

export default function ProtectedRoute({ allowedRoles }) {
    const { user, authStatus } = useAuth();

    if (authStatus === "loading") {
        return <p>Gebruiker controleren...</p>;
    }

    if (!user) {

        return <Navigate
            to={"/Login"}
            replace
            state={{
                message: "je hebt niet de rechten om deze functie te gebruiken",

            
            }}
        />;
    }

    const hasRole = user.roles.some(role =>
        allowedRoles.includes(role)
    );

    if (!hasRole) {
        return <Navigate
            to={sessionStorage.getItem("lastSection") ?? "/projects"}
            replace
            state={{
                error: "je hebt niet de rechten om deze functie te gebruiken"
            }}
        />;

    }

    return <Outlet />;
}