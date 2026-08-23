import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { api } from "../components/Api";
import type { Post, Category } from "../components/Api";
import LikeButton from "../components/Likebutton";
import { PlusCircle, Tag, Clock, User as UserIcon } from "lucide-react";

export default function Feed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [categoryId, setCategoryId] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    api
      .getPosts(categoryId || undefined)
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, [categoryId]);

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#0d0d11",
        color: "#ffffff",
        fontFamily: "'Inter', 'Segoe UI', -apple-system, sans-serif",
        padding: "24px 20px 80px",
        boxSizing: "border-box",
      }}
    >
      {/* Background Image from Home screen in original colors */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url("${encodeURI("/pic1.jpeg")}")`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 0,
          filter: "none",
        }}
      />

      {/* Atmospheric Glass Overlay */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(180deg, rgba(10, 10, 14, 0.78) 0%, rgba(10, 10, 14, 0.6) 45%, rgba(10, 10, 14, 0.88) 100%)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Main Content */}
      <div style={{ position: "relative", zIndex: 10, maxWidth: "840px", margin: "0 auto" }}>
        {/* Top Navbar */}
        <div style={{ marginBottom: "32px" }}>
          <Navbar activeTab="View" transparent textColor="#ffffff" />
        </div>

        {/* Feed Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "28px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <span
              style={{
                fontSize: "12px",
                fontWeight: "700",
                letterSpacing: "2px",
                color: "#60a5fa",
                textTransform: "uppercase",
                backgroundColor: "rgba(0, 0, 0, 0.4)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                padding: "4px 14px",
                borderRadius: "999px",
                border: "1px solid rgba(255, 255, 255, 0.15)",
              }}
            >
              Community Feed
            </span>
            <h1
              style={{
                fontSize: "clamp(24px, 5vw, 34px)",
                fontWeight: "800",
                margin: "12px 0 0 0",
                letterSpacing: "-0.5px",
                textShadow: "0 2px 10px rgba(0,0,0,0.5)",
              }}
            >
              Explore All Stories
            </h1>
          </div>

          <button
            onClick={() => navigate("/create")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#3b82f6",
              color: "#ffffff",
              border: "none",
              padding: "10px 22px",
              borderRadius: "999px",
              fontSize: "13px",
              fontWeight: "700",
              cursor: "pointer",
              boxShadow: "0 6px 20px rgba(59, 130, 246, 0.4)",
              transition: "all 0.2s ease",
            }}
          >
            <PlusCircle size={16} /> New Post
          </button>
        </div>

        {/* Category Pills Filter */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: "28px",
            backgroundColor: "rgba(0, 0, 0, 0.45)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            padding: "8px 12px",
            borderRadius: "16px",
            border: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <button
            onClick={() => setCategoryId("")}
            style={{
              border: "none",
              backgroundColor: !categoryId ? "#ffffff" : "transparent",
              color: !categoryId ? "#000000" : "#d4d4d8",
              fontSize: "13px",
              fontWeight: !categoryId ? "700" : "500",
              padding: "6px 16px",
              borderRadius: "999px",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            All Stories
          </button>
          {categories.map((c) => {
            const isSelected = categoryId === c._id;
            return (
              <button
                key={c._id}
                onClick={() => setCategoryId(isSelected ? "" : c._id)}
                style={{
                  border: "none",
                  backgroundColor: isSelected ? "#ffffff" : "transparent",
                  color: isSelected ? "#000000" : "#d4d4d8",
                  fontSize: "13px",
                  fontWeight: isSelected ? "700" : "500",
                  padding: "6px 16px",
                  borderRadius: "999px",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
              >
                {c.name}
              </button>
            );
          })}
        </div>

        {/* Posts List */}
        {loading ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#a1a1aa" }}>
            Loading stories...
          </div>
        ) : posts.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              backgroundColor: "rgba(0, 0, 0, 0.55)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              borderRadius: "20px",
              border: "1px dashed rgba(255, 255, 255, 0.2)",
            }}
          >
            <h3 style={{ margin: "0 0 8px 0", fontSize: "18px" }}>No stories published yet</h3>
            <p style={{ margin: "0 0 20px 0", color: "#a1a1aa", fontSize: "14px" }}>
              Be the first to share your journey with the community!
            </p>
            <button
              onClick={() => navigate("/create")}
              style={{
                backgroundColor: "#3b82f6",
                color: "#ffffff",
                border: "none",
                padding: "10px 24px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "700",
                cursor: "pointer",
              }}
            >
              Write First Story
            </button>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {posts.map((p) => {
              const excerpt = p.content.length > 180 ? `${p.content.slice(0, 180)}…` : p.content;

              return (
                <article
                  key={p._id}
                  style={{
                    backgroundColor: "rgba(0, 0, 0, 0.55)",
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    borderRadius: "20px",
                    padding: "24px",
                    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
                    transition: "transform 0.25s ease, border-color 0.25s ease",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "16px",
                      marginBottom: "12px",
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      {p.category && (
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            fontSize: "11px",
                            fontWeight: "700",
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                            color: "#60a5fa",
                            backgroundColor: "rgba(59, 130, 246, 0.2)",
                            padding: "3px 10px",
                            borderRadius: "999px",
                            marginBottom: "10px",
                          }}
                        >
                          <Tag size={10} /> {p.category.name}
                        </span>
                      )}

                      <Link to={`/posts/${p._id}`} style={{ textDecoration: "none" }}>
                        <h2
                          style={{
                            margin: "0 0 8px 0",
                            fontSize: "22px",
                            fontWeight: "700",
                            color: "#ffffff",
                            lineHeight: "1.3",
                          }}
                        >
                          {p.title}
                        </h2>
                      </Link>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "14px",
                          fontSize: "12px",
                          color: "#d4d4d8",
                          flexWrap: "wrap",
                        }}
                      >
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                          <UserIcon size={12} /> {p.author?.username || "Anonymous"}
                        </span>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                          <Clock size={12} />{" "}
                          {new Date(p.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </span>
                      </div>
                    </div>

                    <LikeButton
                      postId={p._id}
                      initialLikes={p.likes.length}
                      initiallyLiked={false}
                    />
                  </div>

                  <p
                    style={{
                      margin: "14px 0 18px 0",
                      fontSize: "15px",
                      lineHeight: "1.65",
                      color: "#e4e4e7",
                    }}
                  >
                    {excerpt}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                      paddingTop: "14px",
                    }}
                  >
                    <Link
                      to={`/posts/${p._id}`}
                      style={{
                        color: "#60a5fa",
                        fontSize: "13px",
                        fontWeight: "700",
                        textDecoration: "none",
                      }}
                    >
                      Read full article →
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}