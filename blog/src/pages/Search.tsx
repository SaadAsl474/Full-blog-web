import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { api } from "../components/Api";
import type { Post, Category } from "../components/Api";
import LikeButton from "../components/Likebutton";
import { Search as SearchIcon, X, Tag } from "lucide-react";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [categories, setCategories] = useState<Category[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // Load categories and initial posts
  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    api
      .getPosts(selectedCategory || undefined, query || undefined)
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, [query, selectedCategory]);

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
      {/* Background Image from Home screen */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url("${encodeURI("/pic4.jpeg")}")`,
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
      <div style={{ position: "relative", zIndex: 10, maxWidth: "800px", margin: "0 auto" }}>
        {/* Navigation */}
        <div style={{ marginBottom: "32px" }}>
          <Navbar activeTab="Search" transparent textColor="#ffffff" />
        </div>

        {/* Page Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <h1
            style={{
              fontSize: "clamp(26px, 5vw, 36px)",
              fontWeight: "800",
              margin: "0 0 8px 0",
              letterSpacing: "-0.5px",
              textShadow: "0 2px 10px rgba(0,0,0,0.5)",
            }}
          >
            Search Articles & Stories
          </h1>
          <p
            style={{
              color: "rgba(255, 255, 255, 0.85)",
              fontSize: "15px",
              margin: 0,
              textShadow: "0 2px 8px rgba(0,0,0,0.5)",
            }}
          >
            Find posts by keywords, topics, authors, or categories.
          </p>
        </div>

        {/* Search Input Bar */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            backgroundColor: "rgba(0, 0, 0, 0.55)",
            border: "1px solid rgba(255, 255, 255, 0.18)",
            borderRadius: "16px",
            padding: "4px 18px",
            marginBottom: "20px",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
          }}
        >
          <SearchIcon size={20} color="#a1a1aa" style={{ marginRight: "12px", flexShrink: 0 }} />
          <input
            type="text"
            placeholder="Search by title, keywords, author..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              width: "100%",
              backgroundColor: "transparent",
              border: "none",
              outline: "none",
              color: "#ffffff",
              fontSize: "16px",
              padding: "12px 0",
              fontFamily: "inherit",
            }}
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              style={{
                background: "rgba(255, 255, 255, 0.15)",
                border: "none",
                borderRadius: "50%",
                width: "26px",
                height: "26px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                cursor: "pointer",
                padding: 0,
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: "32px",
            backgroundColor: "rgba(0, 0, 0, 0.45)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            padding: "8px 12px",
            borderRadius: "16px",
            border: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <button
            onClick={() => setSelectedCategory("")}
            style={{
              border: "none",
              backgroundColor: !selectedCategory ? "#ffffff" : "transparent",
              color: !selectedCategory ? "#000000" : "#d4d4d8",
              fontSize: "13px",
              fontWeight: !selectedCategory ? "700" : "500",
              padding: "6px 16px",
              borderRadius: "999px",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            All Categories
          </button>
          {categories.map((c) => {
            const isSelected = selectedCategory === c._id;
            return (
              <button
                key={c._id}
                onClick={() => setSelectedCategory(isSelected ? "" : c._id)}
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

        {/* Search Results Summary */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "16px",
            fontSize: "14px",
            color: "rgba(255, 255, 255, 0.75)",
          }}
        >
          <span>
            {loading
              ? "Searching..."
              : `Found ${posts.length} ${posts.length === 1 ? "story" : "stories"}`}
          </span>
          {(query || selectedCategory) && (
            <button
              onClick={() => {
                setQuery("");
                setSelectedCategory("");
              }}
              style={{
                background: "none",
                border: "none",
                color: "#60a5fa",
                fontSize: "13px",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Results List */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {loading ? (
            <div style={{ textAlign: "center", padding: "40px", color: "#a1a1aa" }}>
              Searching posts...
            </div>
          ) : posts.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "60px 20px",
                backgroundColor: "rgba(0, 0, 0, 0.55)",
                backdropFilter: "blur(16px)",
                WebkitBackdropFilter: "blur(16px)",
                borderRadius: "16px",
                border: "1px dashed rgba(255, 255, 255, 0.2)",
              }}
            >
              <SearchIcon size={40} color="#a1a1aa" style={{ marginBottom: "12px" }} />
              <h3 style={{ margin: "0 0 6px 0", fontSize: "18px" }}>No posts found</h3>
              <p style={{ margin: 0, color: "#d4d4d8", fontSize: "14px" }}>
                Try different keywords or browse all categories in View/Feed.
              </p>
              <Link
                to="/feed"
                style={{
                  display: "inline-block",
                  marginTop: "16px",
                  backgroundColor: "rgba(255, 255, 255, 0.15)",
                  color: "#ffffff",
                  textDecoration: "none",
                  padding: "8px 20px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                Browse All Posts →
              </Link>
            </div>
          ) : (
            posts.map((post) => {
              const excerpt =
                post.content.length > 160 ? `${post.content.slice(0, 160)}…` : post.content;

              return (
                <div
                  key={post._id}
                  style={{
                    backgroundColor: "rgba(0, 0, 0, 0.55)",
                    backdropFilter: "blur(16px)",
                    WebkitBackdropFilter: "blur(16px)",
                    border: "1px solid rgba(255, 255, 255, 0.14)",
                    borderRadius: "16px",
                    padding: "20px 24px",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.35)",
                    transition: "transform 0.2s ease, border-color 0.2s ease",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      gap: "12px",
                      marginBottom: "10px",
                    }}
                  >
                    <div>
                      {post.category && (
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            fontSize: "11px",
                            fontWeight: "600",
                            textTransform: "uppercase",
                            letterSpacing: "0.5px",
                            color: "#60a5fa",
                            backgroundColor: "rgba(59, 130, 246, 0.2)",
                            padding: "3px 10px",
                            borderRadius: "999px",
                            marginBottom: "8px",
                          }}
                        >
                          <Tag size={10} /> {post.category.name}
                        </span>
                      )}
                      <Link
                        to={`/posts/${post._id}`}
                        style={{
                          textDecoration: "none",
                          color: "inherit",
                        }}
                      >
                        <h2
                          style={{
                            margin: "0 0 6px 0",
                            fontSize: "20px",
                            fontWeight: "700",
                            color: "#ffffff",
                            lineHeight: "1.3",
                          }}
                        >
                          {post.title}
                        </h2>
                      </Link>
                      <p
                        style={{
                          margin: 0,
                          fontSize: "13px",
                          color: "#d4d4d8",
                        }}
                      >
                        By {post.author?.username || "Anonymous"} ·{" "}
                        {new Date(post.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </div>

                    <LikeButton
                      postId={post._id}
                      initialLikes={post.likes.length}
                      initiallyLiked={false}
                    />
                  </div>

                  <p
                    style={{
                      margin: "12px 0 16px 0",
                      fontSize: "14px",
                      lineHeight: "1.6",
                      color: "#e4e4e7",
                    }}
                  >
                    {excerpt}
                  </p>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Link
                      to={`/posts/${post._id}`}
                      style={{
                        color: "#60a5fa",
                        fontSize: "13px",
                        fontWeight: "600",
                        textDecoration: "none",
                      }}
                    >
                      Read full story →
                    </Link>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}