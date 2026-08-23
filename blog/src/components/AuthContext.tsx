import { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { ReactNode } from "react";
import { api } from "../components/Api";

type User = { id: string; username: string; email: string };

type AuthState = {
  user: User | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  signup: (username: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

export const AuthContext = createContext<AuthState | null>(null);

// JWT payload locally decode karo — server call ki zaroorat nahi
function decodeToken(token: string): User | null {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    // Expire check
    if (payload.exp && Date.now() / 1000 > payload.exp) return null;
    return { id: payload.id, username: payload.username, email: payload.email };
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // App start par token se user seedha set karo — no API call needed
    const token = localStorage.getItem("token");
    if (!token) return null;
    return decodeToken(token);
  });
  const [loading, setLoading] = useState(false);

  // Background mein server se verify karo (optional — fresh data ke liye)
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    api
      .getProfile()
      .then((data) => setUser(data.user))
      .catch((err: unknown) => {
        const msg = err instanceof Error ? err.message : "";
        // Sirf 401 par token hatao
        if (
          msg.includes("401") ||
          msg.toLowerCase().includes("invalid") ||
          msg.toLowerCase().includes("expired") ||
          msg.toLowerCase().includes("authentication")
        ) {
          localStorage.removeItem("token");
          setUser(null);
        }
        // Network error — existing user state rakho
      });
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const data = await api.login({ username, password });
    localStorage.setItem("token", data.token);
    setUser(data.user);
  }, []);

  const signup = useCallback(async (username: string, email: string, password: string) => {
    const data = await api.signup({ username, email, password });
    localStorage.setItem("token", data.token);
    setUser(data.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

export default AuthContext;
