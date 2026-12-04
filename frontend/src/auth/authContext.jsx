import { useCallback, useState } from "react";
import {
  getUser,
  saveUser,
  saveAccessToken,
  getAccessToken,
  clearAuth,
} from "./authStorage";
import { AuthContext } from "./authContextDef.js";

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => getUser());
  const [accessToken, setAccessToken] = useState(() => getAccessToken());
  const loading = false;

  const login = useCallback((user, token) => {
    saveUser(user);
    saveAccessToken(token);
    setCurrentUser(user);
    setAccessToken(token);
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setCurrentUser(null);
    setAccessToken(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        accessToken,
        loading,
        isAuthenticated: !!currentUser,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
