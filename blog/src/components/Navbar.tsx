import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

type NavbarProps = {
  activeTab: "Home" | "Create" | "View" | "Search";
  transparent?: boolean;
  textColor?: string;
};

const NAV_ITEMS: { name: "Home" | "Create" | "View" | "Search"; path: string }[] = [
  { name: "Home", path: "/" },
  { name: "Create", path: "/create" },
  { name: "View", path: "/feed" },
  { name: "Search", path: "/search" },
];

export default function Navbar({ activeTab, transparent = false, textColor = "#000000" }: NavbarProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        width: "100%",
        gap: isMobile ? "12px" : "16px",
        flexDirection: isMobile ? "column" : "row",
        zIndex: 50,
      }}
    >
      {/* Top row on mobile: Logo + User Login/Logout */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: isMobile ? "100%" : "auto",
          flex: isMobile ? "none" : "1 1 0%",
        }}
      >
        {/* Left Logo / Brand */}
        <div
          onClick={() => navigate("/")}
          style={{
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          <span
            style={{
              fontWeight: "800",
              fontSize: isMobile ? "16px" : "18px",
              letterSpacing: "-0.5px",
              color: textColor,
              textTransform: "uppercase",
            }}
          >
            BLOG<span style={{ color: "#3b82f6" }}>.</span>
          </span>
        </div>

        {/* User / Login on mobile right side */}
        {isMobile && (
          <div>
            {user ? (
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: "600",
                    color: textColor,
                    opacity: 0.9,
                  }}
                >
                  {user.username}
                </span>
                <button
                  style={{
                    ...actionButtonStyle,
                    padding: "6px 14px",
                    fontSize: "11px",
                    color: textColor,
                    borderColor: textColor === "#ffffff" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.2)",
                    backgroundColor: textColor === "#ffffff" ? "rgba(0,0,0,0.4)" : "rgba(255,255,255,0.6)",
                  }}
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                >
                  Log out
                </button>
              </div>
            ) : (
              <button
                style={{
                  ...actionButtonStyle,
                  padding: "6px 14px",
                  fontSize: "11px",
                  color: textColor,
                  borderColor: textColor === "#ffffff" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.2)",
                  backgroundColor: textColor === "#ffffff" ? "rgba(0,0,0,0.4)" : "rgba(255,255,255,0.6)",
                }}
                onClick={() => navigate("/login")}
              >
                Log in
              </button>
            )}
          </div>
        )}
      </div>

      {/* Center Navigation Capsule */}
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: isMobile ? "2px" : "4px",
          backgroundColor: transparent ? "rgba(0, 0, 0, 0.75)" : "#000000",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          padding: isMobile ? "4px 5px" : "5px 7px",
          borderRadius: "999px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
          maxWidth: "100%",
          overflowX: "auto",
          WebkitOverflowScrolling: "touch",
          margin: isMobile ? "0 auto" : "0",
        }}
      >
        {NAV_ITEMS.filter((item) => item.name === "Home" || !!user).map((item) => {
          const active = activeTab === item.name;
          return (
            <button
              key={item.name}
              onClick={() => navigate(item.path)}
              style={{
                border: "none",
                backgroundColor: active ? "#ffffff" : "transparent",
                color: active ? "#000000" : "#a1a1a1",
                fontSize: isMobile ? "12px" : "13px",
                fontWeight: active ? "700" : "500",
                padding: isMobile ? "6px 14px" : "8px 18px",
                borderRadius: "999px",
                cursor: "pointer",
                transition: "all 0.25s ease",
                whiteSpace: "nowrap",
              }}
            >
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Right Login / User / Logout on Desktop */}
      {!isMobile && (
        <div style={{ flex: "1 1 0%", textAlign: "right" }}>
          {user ? (
            <div style={{ display: "inline-flex", alignItems: "center", gap: "10px" }}>
              <span
                style={{
                  fontSize: "13px",
                  fontWeight: "600",
                  color: textColor,
                  opacity: 0.9,
                }}
              >
                Hi, {user.username}
              </span>
              <button
                style={{
                  ...actionButtonStyle,
                  color: textColor,
                  borderColor: textColor === "#ffffff" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.2)",
                  backgroundColor: textColor === "#ffffff" ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.6)",
                }}
                onClick={() => {
                  logout();
                  navigate("/");
                }}
              >
                Log out
              </button>
            </div>
          ) : (
            <button
              style={{
                ...actionButtonStyle,
                color: textColor,
                borderColor: textColor === "#ffffff" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.2)",
                backgroundColor: textColor === "#ffffff" ? "rgba(0,0,0,0.3)" : "rgba(255,255,255,0.6)",
              }}
              onClick={() => navigate("/login")}
            >
              Log in
            </button>
          )}
        </div>
      )}
    </header>
  );
}

const actionButtonStyle = {
  border: "1px solid rgba(0,0,0,0.2)",
  backdropFilter: "blur(8px)",
  WebkitBackdropFilter: "blur(8px)",
  fontSize: "12px",
  fontWeight: "600",
  letterSpacing: "0.5px",
  padding: "8px 18px",
  borderRadius: "999px",
  cursor: "pointer",
  transition: "all 0.2s ease",
};
