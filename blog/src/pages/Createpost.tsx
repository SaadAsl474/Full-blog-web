import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { api } from "../components/Api";
import type { Category } from "../components/Api";
import { useAuth } from "../components/AuthContext";
import { Send } from "lucide-react";

export default function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [isAddingNewCat, setIsAddingNewCat] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    api.getCategories().then(setCategories).catch(() => {});
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!user) {
      return setError("Post karne ke liye pehle login karein.");
    }

    if (!title.trim() || !content.trim()) {
      return setError("Please provide both a title and article content.");
    }
    setError("");
    setSubmitting(true);

    try {
      let finalCategoryId = categoryId;

      if (isAddingNewCat && customCategory.trim()) {
        const newCat = await api.createCategory(customCategory.trim());
        finalCategoryId = newCat._id;
      }

      const post = await api.createPost({
        title: title.trim(),
        content: content.trim(),
        category: finalCategoryId || undefined,
      });

      navigate(`/posts/${post._id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create post");
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#0d0d11",
        color: "#ffffff",
        fontFamily: "'Inter', 'Segoe UI', -apple-system, sans-serif",
        padding: "24px 20px 60px",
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
          backgroundImage: `url("${encodeURI("/pic 3.jpeg")}")`,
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
            "linear-gradient(180deg, rgba(10, 10, 14, 0.75) 0%, rgba(10, 10, 14, 0.55) 45%, rgba(10, 10, 14, 0.85) 100%)",
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Main Content */}
      <div style={{ position: "relative", zIndex: 10, maxWidth: "720px", margin: "0 auto" }}>
        {/* Navigation */}
        <div style={{ marginBottom: "32px" }}>
          <Navbar activeTab="Create" transparent textColor="#ffffff" />
        </div>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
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
            Editor Space
          </span>
          <h1
            style={{
              fontSize: "clamp(24px, 5vw, 36px)",
              fontWeight: "800",
              margin: "12px 0 8px 0",
              letterSpacing: "-0.5px",
              textShadow: "0 2px 10px rgba(0,0,0,0.5)",
            }}
          >
            Write a New Story
          </h1>
          <p
            style={{
              color: "rgba(255, 255, 255, 0.85)",
              fontSize: "15px",
              margin: 0,
              textShadow: "0 2px 8px rgba(0,0,0,0.5)",
            }}
          >
            Share your experiences, rituals, adventures, and insights.
          </p>
        </div>

        {/* Post Form with Glassmorphism Card */}
        <div
          style={{
            backgroundColor: "rgba(0, 0, 0, 0.55)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            borderRadius: "24px",
            padding: "32px",
            backdropFilter: "blur(18px)",
            WebkitBackdropFilter: "blur(18px)",
            boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
          }}
        >
          <form onSubmit={handleSubmit}>
            {/* Title Input */}
            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#e4e4e7",
                  marginBottom: "8px",
                }}
              >
                Post Title *
              </label>
              <input
                type="text"
                placeholder="e.g. Whispers of the High Mountains"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                style={{
                  width: "100%",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  borderRadius: "14px",
                  padding: "12px 16px",
                  color: "#ffffff",
                  fontSize: "16px",
                  outline: "none",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                }}
                required
              />
            </div>

            {/* Category Selection */}
            <div style={{ marginBottom: "20px" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "8px",
                }}
              >
                <label style={{ fontSize: "13px", fontWeight: "600", color: "#e4e4e7" }}>
                  Category
                </label>
                <button
                  type="button"
                  onClick={() => setIsAddingNewCat(!isAddingNewCat)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#60a5fa",
                    fontSize: "12px",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  {isAddingNewCat ? "Choose from existing" : "+ Add custom category"}
                </button>
              </div>

              {isAddingNewCat ? (
                <input
                  type="text"
                  placeholder="Enter new category name..."
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  style={{
                    width: "100%",
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "14px",
                    padding: "12px 16px",
                    color: "#ffffff",
                    fontSize: "14px",
                    outline: "none",
                    boxSizing: "border-box",
                    fontFamily: "inherit",
                  }}
                />
              ) : (
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  style={{
                    width: "100%",
                    backgroundColor: "#16161e",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    borderRadius: "14px",
                    padding: "12px 16px",
                    color: "#ffffff",
                    fontSize: "14px",
                    outline: "none",
                    boxSizing: "border-box",
                    fontFamily: "inherit",
                  }}
                >
                  <option value="">Select category (optional)</option>
                  {categories.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Content Textarea */}
            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "13px",
                  fontWeight: "600",
                  color: "#e4e4e7",
                  marginBottom: "8px",
                }}
              >
                Story Content *
              </label>
              <textarea
                placeholder="Write your story here... Describe the scenes, memories, details, and perspectives."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={10}
                style={{
                  width: "100%",
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  borderRadius: "16px",
                  padding: "16px",
                  color: "#ffffff",
                  fontSize: "15px",
                  lineHeight: "1.65",
                  outline: "none",
                  boxSizing: "border-box",
                  resize: "vertical",
                  fontFamily: "inherit",
                }}
                required
              />
            </div>

            {/* Error Message */}
            {error && (
              <div
                style={{
                  backgroundColor: "rgba(239, 68, 68, 0.2)",
                  border: "1px solid rgba(239, 68, 68, 0.4)",
                  borderRadius: "12px",
                  padding: "10px 16px",
                  color: "#fca5a5",
                  fontSize: "13px",
                  marginBottom: "20px",
                }}
              >
                {error}
              </div>
            )}

            {/* Submit Button */}
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => navigate("/feed")}
                style={{
                  backgroundColor: "rgba(0, 0, 0, 0.4)",
                  color: "#e4e4e7",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  padding: "12px 24px",
                  borderRadius: "999px",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  flex: "1 1 120px",
                  textAlign: "center",
                }}
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={submitting}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  backgroundColor: "#3b82f6",
                  color: "#ffffff",
                  border: "none",
                  padding: "12px 32px",
                  borderRadius: "999px",
                  fontSize: "14px",
                  fontWeight: "700",
                  cursor: submitting ? "not-allowed" : "pointer",
                  boxShadow: "0 8px 24px rgba(59, 130, 246, 0.4)",
                  opacity: submitting ? 0.7 : 1,
                  transition: "all 0.2s ease",
                  flex: "1 1 180px",
                }}
              >
                {submitting ? (
                  "Publishing..."
                ) : (
                  <>
                    <Send size={16} /> Publish Post
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}