import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

// Public folder local images with original vibrant colors
const BACKGROUND_IMAGES = [
  "/pic1.jpeg",
  "/pic2.jpeg",
  "/pic 3.jpeg",
  "/pic4.jpeg",
];

const SLIDE_CAPTIONS = [
  "WHERE RAW ELEMENTS BECOME RITUAL",
  "ELEVATION OF THE SPIRIT & WILD TRAILS",
  "MISTY VALLEYS & TIMELESS SANCTUARIES",
  "CAPTURING LIGHT ACROSS MOUNTAIN RIDGES",
];

export default function Home() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto cycle background images
  useEffect(() => {
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % BACKGROUND_IMAGES.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        overflowX: "hidden",
        backgroundColor: "#0a0a0c",
        color: "#ffffff",
        fontFamily: "'Inter', 'Segoe UI', -apple-system, sans-serif",
      }}
    >
      {/* Background Images - Showing in FULL ORIGINAL COLOR */}
      {BACKGROUND_IMAGES.map((src, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url("${encodeURI(src)}")`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: i === activeIndex ? 1 : 0,
            transform: i === activeIndex ? "scale(1.03)" : "scale(1)",
            transition: "opacity 1.6s ease-in-out, transform 7s ease-out",
            filter: "none", // NO GRAYSCALE - Display original photo colors
            zIndex: 1,
          }}
        />
      ))}

      {/* Modern Gradient Overlay for Text Readability while preserving photo colors */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.75) 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      {/* Main Content Layout */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: isMobile ? "20px 16px" : "28px 40px",
          boxSizing: "border-box",
        }}
      >
        {/* Top Header Navigation */}
        <Navbar activeTab="Home" transparent textColor="#ffffff" />

        {/* Hero Section */}
        <main
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            margin: "auto 0",
            width: "100%",
            padding: "40px 0",
          }}
        >

          {/* Main Title */}
          <h1
            style={{
              fontSize: "clamp(30px, 7vw, 68px)",
              fontWeight: "900",
              lineHeight: "1.08",
              letterSpacing: "-0.02em",
              textTransform: "uppercase",
              margin: "0 0 24px 0",
              color: "#ffffff",
              maxWidth: "920px",
              wordBreak: "break-word",
              textShadow: "0 4px 24px rgba(0,0,0,0.6)",
              transition: "all 0.5s ease",
            }}
          >
            {SLIDE_CAPTIONS[activeIndex]}
          </h1>

          <p
            style={{
              fontSize: isMobile ? "14px" : "17px",
              color: "rgba(255, 255, 255, 0.88)",
              maxWidth: "600px",
              margin: "0 0 32px 0",
              lineHeight: "1.6",
              textShadow: "0 2px 10px rgba(0,0,0,0.5)",
            }}
          >
            Explore stories, share your journey, and discover perspectives from creators around the world.
          </p>

          {/* Interactive CTA Buttons */}
          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <button
              onClick={() => navigate("/feed")}
              style={{
                backgroundColor: "#ffffff",
                color: "#000000",
                border: "none",
                fontSize: "14px",
                fontWeight: "700",
                padding: "12px 28px",
                borderRadius: "999px",
                cursor: "pointer",
                boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              Explore Feed (View)
            </button>

            <button
              onClick={() => navigate("/search")}
              style={{
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                color: "#ffffff",
                border: "1px solid rgba(255, 255, 255, 0.4)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                fontSize: "14px",
                fontWeight: "600",
                padding: "12px 26px",
                borderRadius: "999px",
                cursor: "pointer",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(255, 255, 255, 0.15)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.5)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Search
            </button>
          </div>
        </main>

        {/* Footer Navigation Dots */}
        <footer
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            paddingTop: "16px",
          }}
        >
          {/* Prev / Nexm run devt controls */}
          <button
            onClick={() =>
              setActiveIndex((i) => (i - 1 + BACKGROUND_IMAGES.length) % BACKGROUND_IMAGES.length)
            }
            style={navArrowBtnStyle}
            title="Previous picture"
          >
            ←
          </button>

          {/* Interactive Dots */}
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            {BACKGROUND_IMAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                style={{
                  border: "none",
                  padding: 0,
                  width: activeIndex === i ? "32px" : "8px",
                  height: "8px",
                  borderRadius: "999px",
                  backgroundColor: activeIndex === i ? "#ffffff" : "rgba(255, 255, 255, 0.4)",
                  cursor: "pointer",
                  transition: "all 0.4s ease",
                }}
                title={`Switch to picture ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setActiveIndex((i) => (i + 1) % BACKGROUND_IMAGES.length)}
            style={navArrowBtnStyle}
            title="Next picture"
          >
            →
          </button>
        </footer>
      </div>
    </div>
  );
}

const navArrowBtnStyle = {
  backgroundColor: "rgba(0, 0, 0, 0.35)",
  border: "1px solid rgba(255, 255, 255, 0.25)",
  color: "#ffffff",
  fontSize: "14px",
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  cursor: "pointer",
  backdropFilter: "blur(6px)",
  WebkitBackdropFilter: "blur(6px)",
  transition: "all 0.2s ease",
};