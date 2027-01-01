import React, { useState } from "react";
import { ImageOff } from "lucide-react";

export default function ScreenshotImage({
  src,
  alt,
  title,
  subtitle,
  initials = "APP",
  gradient = "from-sky-700 to-cyan-900",
  className = "w-full h-full object-contain",
}) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt || `${title} screenshot placeholder`}
        className={`w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-center justify-center p-4 text-center text-sky-50 select-none rounded-lg`}
      >
        <div className="mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm border border-sky-200/30">
          <ImageOff size={20} aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-bold tracking-wide">
          {title || initials}
        </span>
        <span className="mt-1 text-[11px] text-sky-100/85 max-w-[220px]">
          {subtitle || "Preview unavailable"}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
