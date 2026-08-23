import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { api } from "../components/Api";
import type { Comment } from "../components/Api";
import { useAuth } from "../components/AuthContext";
import { MessageSquare, Send, Trash2 } from "lucide-react";

export default function CommentSection({ postId }: { postId: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { user } = useAuth();

  const load = () => {
    api.getComments(postId).then(setComments).catch(() => {});
  };

  useEffect(() => {
    load();
  }, [postId]);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return setError("Please write a comment first");
    setError("");
    setSubmitting(true);
    try {
      await api.addComment(postId, text.trim());
      setText("");
      load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to add comment");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this comment?")) return;
    await api.deleteComment(id);
    load();
  };

  return (
    <div
      style={{
        marginTop: "36px",
        borderTop: "1px solid rgba(255, 255, 255, 0.1)",
        paddingTop: "28px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          marginBottom: "20px",
        }}
      >
        <MessageSquare size={18} color="#60a5fa" />
        <h3 style={{ margin: 0, fontSize: "clamp(16px, 3.5vw, 18px)", fontWeight: "700" }}>
          Comments ({comments.length})
        </h3>
      </div>

      {/* Add Comment Form */}
      <form onSubmit={submit} style={{ marginBottom: "28px" }}>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder={
              user
                ? `Comment as ${user.username}...`
                : "Add your thoughts or reflections..."
            }
            value={text}
            onChange={(e) => setText(e.target.value)}
            style={{
              flex: "1 1 220px",
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              borderRadius: "14px",
              padding: "12px 16px",
              color: "#ffffff",
              fontSize: "14px",
              outline: "none",
              fontFamily: "inherit",
              boxSizing: "border-box",
            }}
          />
          <button
            type="submit"
            disabled={submitting}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "6px",
              backgroundColor: "#3b82f6",
              color: "#ffffff",
              border: "none",
              padding: "12px 20px",
              borderRadius: "14px",
              fontSize: "13px",
              fontWeight: "700",
              cursor: submitting ? "not-allowed" : "pointer",
              transition: "all 0.2s ease",
              flex: "0 0 auto",
            }}
          >
            <Send size={14} /> Post
          </button>
        </div>
        {error && (
          <p style={{ margin: "8px 0 0 0", fontSize: "12px", color: "#fca5a5" }}>{error}</p>
        )}
      </form>

      {/* Comment List */}
      {comments.length === 0 ? (
        <p style={{ color: "#a1a1aa", fontSize: "14px", fontStyle: "italic", margin: 0 }}>
          No comments yet. Share your thoughts!
        </p>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {comments.map((c) => {
            const isOwner = user && user.id === c.author?._id;
            return (
              <div
                key={c._id}
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "14px",
                  padding: "14px 18px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "12px",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                    <span style={{ fontWeight: "700", fontSize: "13px", color: "#60a5fa" }}>
                      {c.author?.username || "Guest"}
                    </span>
                    <span style={{ fontSize: "11px", color: "#a1a1aa" }}>
                      {new Date(c.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: "14px", color: "#e4e4e7", lineHeight: "1.5" }}>
                    {c.text}
                  </p>
                </div>

                {isOwner && (
                  <button
                    onClick={() => handleDelete(c._id)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#a1a1aa",
                      cursor: "pointer",
                      padding: "4px",
                    }}
                    title="Delete comment"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}