import { createContext, useContext, useEffect, useState } from "react";
import * as authApi from "../api/auth.js";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [authStatus, setAuthStatus] = useState("loading");

    async function refreshUser() {
        try {
            const current = await authApi.getMe();
            setUser(current);
        } catch (error) {
            if(error.status !== 401) {
                console.error("Aanmeldstatus ophalen mislukt", error);
            }
            setUser(null);
        } finally {
            setAuthStatus("ready");

        }
    }

    useEffect(() => {
        refreshUser();
    }, []);
    
    async function login(credentials) {
        await authApi.login(credentials);
        await refreshUser();
    }

    async function logout() {
        await authApi.logout();
        setUser(null)
    }

      const canEdit = user?.roles.some(role => ["Editor", "Admin"].includes(role)) ?? false;
    
      return<AuthContext.Provider value={{user, authStatus, canEdit, login, logout, refreshUser}}>
        {children}
      </AuthContext.Provider>
}