import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../components/AuthContext";

export default function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  // Auth check hone tak wait karo — redirect mat karo
  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundColor: "#0d0d11",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          fontSize: "16px",
        }}
      >
        Loading...
      </div>
    );
  }

  // Token nahi / login nahi — login page par bhejo
  if (!user) return <Navigate to="/login" replace />;

  return <>{children}</>;
}
