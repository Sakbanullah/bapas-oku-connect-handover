import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { User } from "./types";
import { apiClient, setAccessToken } from "./api";

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// Minimal state representation
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("bapas_user");
    return saved ? JSON.parse(saved) : null;
  });

  // Listener to force logout if refresh token expired globally in apiClient
  useEffect(() => {
    const handleExpired = () => {
      logout();
    };
    window.addEventListener("auth-expired", handleExpired);
    return () => window.removeEventListener("auth-expired", handleExpired);
  }, []);

  const login = async (
    username: string,
    password: string,
  ): Promise<boolean> => {
    try {
      const res = await apiClient.post("/api/auth/login", {
        username,
        password,
      });

      const { user: loggedInUser, accessToken } = res.data;
      if (!loggedInUser) return false;

      // Set global token bearer for subsequent API calls
      setAccessToken(accessToken);

      setUser(loggedInUser);
      localStorage.setItem("bapas_user", JSON.stringify(loggedInUser));
      return true;
    } catch (err) {
      console.error("Login error:", err);
      return false;
    }
  };

  const logout = async () => {
    try {
      await apiClient.post("/api/auth/logout");
      setAccessToken("");
    } catch (e) {}

    setUser(null);
    localStorage.removeItem("bapas_user");
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
