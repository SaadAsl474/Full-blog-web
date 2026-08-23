import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { api } from "../components/Api";
import type { Post } from "../components/Api";
import { useAuth } from "../components/AuthContext";
import LikeButton from "../components/Likebutton";
import CommentSection from "../pages/Commentsection";
import { Tag, ArrowLeft, Trash2, Calendar, User as UserIcon } from "lucide-react";

export default function PostDetail() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      setLoading(true);
      api
        .getPost(id)
        .then(setPost)
        .catch((err) => setError(err.message || "Failed to load post"))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const handleDelete = async () => {
    if (!post || !window.confirm("Are you sure you want to delete this story?")) return;
    try {
      await api.deletePost(post._id);
      navigate("/feed");
    } catch (err) {
      alert(err instanceof Error ? err.message : "Could not delete post");
    }
  };

  const isAuthor = !!user && user.id === post?.author?._id;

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
          backgroundImage: `url("${encodeURI("/pic2.jpeg")}")`,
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
      <div style={{ position: "relative", zIndex: 10, maxWidth: "780px", margin: "0 auto" }}>
        {/* Top Navbar */}
        <div style={{ marginBottom: "32px" }}>
          <Navbar activeTab="View" transparent textColor="#ffffff" />
        </div>

        {/* Back Link */}
        <Link
          to="/feed"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            color: "rgba(255, 255, 255, 0.8)",
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            padding: "6px 16px",
            borderRadius: "999px",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            textDecoration: "none",
            fontSize: "13px",
            fontWeight: "600",
            marginBottom: "24px",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255, 255, 255, 0.8)")}
        >
          <ArrowLeft size={16} /> Back to all stories
        </Link>

        {loading ? (
          <div style={{ textAlign: "center", padding: "60px 0", color: "#a1a1aa" }}>
            Loading article...
          </div>
        ) : error || !post ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              backgroundColor: "rgba(0, 0, 0, 0.6)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              borderRadius: "20px",
              border: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            <h2 style={{ fontSize: "22px", margin: "0 0 8px 0" }}>Story Not Found</h2>
            <p style={{ color: "#a1a1aa", marginBottom: "20px" }}>
              The post you are looking for does not exist or has been removed.
            </p>
            <Link
              to="/feed"
              style={{
                backgroundColor: "#3b82f6",
                color: "#ffffff",
                textDecoration: "none",
                padding: "10px 24px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "700",
              }}
            >
              Browse Feed
            </Link>
          </div>
        ) : (
          <article
            style={{
              backgroundColor: "rgba(0, 0, 0, 0.6)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              borderRadius: "24px",
              padding: "36px",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
            }}
          >
            {/* Category Tag */}
            {post.category && (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "12px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  color: "#60a5fa",
                  backgroundColor: "rgba(59, 130, 246, 0.2)",
                  padding: "4px 12px",
                  borderRadius: "999px",
                  marginBottom: "16px",
                }}
              >
                <Tag size={12} /> {post.category.name}
              </span>
            )}

            {/* Post Title */}
            <h1
              style={{
                fontSize: "clamp(26px, 5vw, 40px)",
                fontWeight: "800",
                lineHeight: "1.2",
                margin: "0 0 16px 0",
                letterSpacing: "-0.5px",
                textShadow: "0 2px 10px rgba(0,0,0,0.4)",
              }}
            >
              {post.title}
            </h1>

            {/* Author, Date & Like Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "16px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.12)",
                paddingBottom: "20px",
                marginBottom: "28px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  fontSize: "13px",
                  color: "#d4d4d8",
                  flexWrap: "wrap",
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <UserIcon size={14} color="#60a5fa" />
                  <strong style={{ color: "#ffffff" }}>
                    {post.author?.username || "Anonymous"}
                  </strong>
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <Calendar size={14} />
                  {new Date(post.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <LikeButton
                  postId={post._id}
                  initialLikes={post.likes.length}
                  initiallyLiked={!!user && post.likes.includes(user.id)}
                />

                {isAuthor && (
                  <button
                    onClick={handleDelete}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      backgroundColor: "rgba(239, 68, 68, 0.2)",
                      border: "1px solid rgba(239, 68, 68, 0.35)",
                      color: "#fca5a5",
                      fontSize: "12px",
                      fontWeight: "600",
                      padding: "6px 14px",
                      borderRadius: "14px",
                      cursor: "pointer",
                    }}
                    title="Delete this story"
                  >
                    <Trash2 size={13} /> Delete
                  </button>
                )}
              </div>
            </div>

            {/* Article Content */}
            <div
              style={{
                fontSize: "16px",
                lineHeight: "1.8",
                color: "#f4f4f5",
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              {post.content}
            </div>

            {/* Comment Section */}
            <CommentSection postId={post._id} />
          </article>
        )}
      </div>
    </div>
  );
}