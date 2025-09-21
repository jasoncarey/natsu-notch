import React from "react";

type Props = {
  videoSrc?: string; // optional loop (mp4/gif)
  className?: string;
};

export default function Background({ videoSrc, className }: Props) {
  return (
    <div className={`absolute inset-0 overflow-hidden rounded-[24px] ${className ?? ""}`}>
      {videoSrc ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
        />
      ) : null}
      {/* pastel gradient overlay for legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,214,181,0.88), rgba(249,208,217,0.88) 50%, rgba(201,219,242,0.88))"
        }}
      />
    </div>
  );
}