import { createContext, useContext, useState } from "react";

type UserRole = "admin" | "common";

type SessionContextType = {
  userRole: UserRole | null;
  isAuthenticated: boolean;
  login: (role: UserRole) => void;
  logout: () => void;
};

const SessionContext = createContext<SessionContextType | null>(null);

export const useAuth = (): SessionContextType => {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error("useAuth requiere estar dentro de SessionProvider");
  return ctx;
};

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (role: UserRole) => {
    setUserRole(role);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUserRole(null);
    setIsAuthenticated(false);
  };

  return (
    <SessionContext.Provider value={{ userRole, isAuthenticated, login, logout }}>
      {children}
    </SessionContext.Provider>
  );
};