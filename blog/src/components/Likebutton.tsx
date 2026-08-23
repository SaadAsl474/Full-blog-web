import { useState } from "react";
import { Heart } from "lucide-react";
import { api } from "../components/Api";
import { useAuth } from "../components/AuthContext";

export default function LikeButton({
  postId,
  initialLikes,
  initiallyLiked,
}: {
  postId: string;
  initialLikes: number;
  initiallyLiked?: boolean;
}) {
  const { user } = useAuth();
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(!!initiallyLiked);
  const [busy, setBusy] = useState(false);

  const toggle = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (busy) return;
    setBusy(true);

    // Optimistic UI update
    const nextLiked = !liked;
    setLiked(nextLiked);
    setLikes((l) => (nextLiked ? l + 1 : Math.max(0, l - 1)));

    try {
      const data = await api.toggleLike(postId);
      setLikes(data.likes);
      setLiked(data.liked);
    } catch {
      // Revert if error
      setLiked(liked);
      setLikes(likes);
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      onClick={toggle}
      title={liked ? "Unlike story" : "Like story"}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        border: "1px solid rgba(255, 255, 255, 0.15)",
        backgroundColor: liked ? "rgba(244, 63, 94, 0.15)" : "rgba(255, 255, 255, 0.06)",
        backdropFilter: "blur(8px)",
        WebkitBackdropFilter: "blur(8px)",
        borderRadius: "999px",
        padding: "6px 14px",
        cursor: "pointer",
        fontSize: "13px",
        fontWeight: "600",
        color: liked ? "#fb7185" : "#e4e4e7",
        transition: "all 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(1.05)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      <Heart
        size={14}
        fill={liked ? "#fb7185" : "none"}
        color={liked ? "#fb7185" : "#a1a1aa"}
        style={{ transition: "all 0.2s ease" }}
      />
      <span>{likes}</span>
    </button>
  );
}