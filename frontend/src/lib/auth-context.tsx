import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
  useRef,
  useCallback,
} from "react";
import { isAxiosError } from "axios";
import { User } from "./types";
import { apiClient, setAccessToken } from "./api";

interface AuthContextType {
  user: User | null;
  login: (
    username: string,
    password: string,
  ) => Promise<{ success: boolean; reason?: "invalid_credentials" | "network" | "server" }>;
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
  const initialUser = useRef<User | null>(user);
  const [isInitializing, setIsInitializing] = useState(true);

  const login = async (
    username: string,
    password: string,
  ): Promise<{ success: boolean; reason?: "invalid_credentials" | "network" | "server" }> => {
    try {
      const res = await apiClient.post("/api/auth/login", {
        username,
        password,
      });

      const { user: loggedInUser, accessToken } = res.data;
      if (!loggedInUser) {
        return { success: false, reason: "server" };
      }

      // Set global token bearer for subsequent API calls
      setAccessToken(accessToken);

      setUser(loggedInUser);
      localStorage.setItem("bapas_user", JSON.stringify(loggedInUser));
      return { success: true };
    } catch (err) {
      console.error("Login error:", err);
      if (isAxiosError(err)) {
        if (!err.response) {
          return { success: false, reason: "network" };
        }
        if (err.response.status === 401) {
          return { success: false, reason: "invalid_credentials" };
        }
      }
      return { success: false, reason: "server" };
    }
  };

  const logout = useCallback(async () => {
    try {
      await apiClient.post("/api/auth/logout");
      setAccessToken("");
    } catch (e) {}

    setUser(null);
    localStorage.removeItem("bapas_user");
  }, []);

  // Listener to force logout if refresh token expired globally in apiClient
  useEffect(() => {
    const handleExpired = () => {
      logout();
    };
    window.addEventListener("auth-expired", handleExpired);
    return () => window.removeEventListener("auth-expired", handleExpired);
  }, [logout]);

  useEffect(() => {
    const initializePersistentSession = async () => {
      if (!initialUser.current) {
        setIsInitializing(false);
        return;
      }

      try {
        const res = await apiClient.post(
          "/api/auth/refresh",
          {},
          { withCredentials: true },
        );

        setAccessToken(res.data.accessToken);
      } catch (error) {
        console.error("Session refresh failed:", error);
        if (isAxiosError(error) && !error.response) {
          return;
        }

        await logout();
      } finally {
        setIsInitializing(false);
      }
    };

    initializePersistentSession();
  }, [logout]);

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="text-sm text-muted-foreground">Memeriksa sesi...</span>
      </div>
    );
  }

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated: !!user }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
