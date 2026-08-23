import { Link } from "react-router-dom";
import LikeButton from "../components/Likebutton";
import { useAuth } from "../components/AuthContext";
import type { Post } from "../components/Api";
import { Tag, Clock, User as UserIcon } from "lucide-react";

export default function PostCard({ post }: { post: Post }) {
  const { user } = useAuth();
  const excerpt = post.content.length > 160 ? `${post.content.slice(0, 160)}…` : post.content;

  return (
    <article
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.55)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255, 255, 255, 0.14)",
        borderRadius: "20px",
        padding: "24px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
        marginBottom: "20px",
        transition: "transform 0.25s ease",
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
          {post.category && (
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
              <Tag size={10} /> {post.category.name}
            </span>
          )}

          <Link to={`/posts/${post._id}`} style={{ textDecoration: "none" }}>
            <h2
              style={{
                margin: "0 0 8px 0",
                fontSize: "20px",
                fontWeight: "700",
                color: "#ffffff",
                lineHeight: "1.3",
              }}
            >
              {post.title}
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
              <UserIcon size={12} /> {post.author?.username || "Anonymous"}
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
              <Clock size={12} />{" "}
              {new Date(post.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        <LikeButton
          postId={post._id}
          initialLikes={post.likes.length}
          initiallyLiked={!!user && post.likes.includes(user.id)}
        />
      </div>

      <p
        style={{
          margin: "14px 0 18px 0",
          fontSize: "14px",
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
          to={`/posts/${post._id}`}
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
}