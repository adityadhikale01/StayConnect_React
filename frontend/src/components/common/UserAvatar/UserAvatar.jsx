import { useState } from "react";
import "./UserAvatar.css";

const AVATAR_COLORS = [
  "linear-gradient(135deg, #2563eb, #1d4ed8)",
  "linear-gradient(135deg, #4f46e5, #6366f1)",
  "linear-gradient(135deg, #ff385c, #e11d48)",
  "linear-gradient(135deg, #0284c7, #2563eb)",
  "linear-gradient(135deg, #059669, #10b981)",
  "linear-gradient(135deg, #7c3aed, #4f46e5)",
];

function getInitials(name) {
  const clean = (name || "User").trim();
  if (!clean) return "U";
  const parts = clean.split(/\s+/);
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

function getColorGradient(name) {
  const text = (name || "User").trim();
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = text.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export default function UserAvatar({
  name = "User",
  avatar = null,
  size = "md",
  className = "",
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showImage = Boolean(avatar) && !imgFailed;
  const initials = getInitials(name);

  if (showImage) {
    return (
      <img
        src={avatar}
        alt={name || "User avatar"}
        className={`sc-avatar sc-avatar--${size} ${className}`.trim()}
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <div
      className={`sc-avatar sc-avatar--fallback sc-avatar--${size} ${className}`.trim()}
      style={{ background: getColorGradient(name) }}
      aria-label={name || "User avatar"}
      title={name}
    >
      <span>{initials}</span>
    </div>
  );
}
