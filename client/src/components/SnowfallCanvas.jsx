import React, { useEffect, useRef } from "react";

function createFlake(width, height, initial = false) {
  return {
    x: Math.random() * width,
    y: initial ? Math.random() * height : -10 - Math.random() * 40,
    radius: 1.2 + Math.random() * 2.4,
    speedY: 0.4 + Math.random() * 0.85,
    driftX: (Math.random() - 0.5) * 0.4,
    opacity: 0.35 + Math.random() * 0.5,
  };
}

export default function SnowfallCanvas({ enabled = true, isDark = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;

    // Respect prefers-reduced-motion: render no snow.
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = null;
    let width = 0;
    let height = 0;
    let flakes = [];
    let isPaused = document.hidden;

    const initFlakes = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : 420;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = window.innerWidth < 768 ? 25 : 60;
      flakes = Array.from({ length: count }, () =>
        createFlake(width, height, true)
      );
    };

    const drawFrame = () => {
      if (isPaused) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const colorBase = isDark ? "232, 246, 255" : "3, 105, 161";

      for (const flake of flakes) {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colorBase}, ${isDark ? flake.opacity : flake.opacity * 0.42})`;
        ctx.fill();

        flake.y += flake.speedY;
        flake.x += flake.driftX;

        if (flake.y > height + 10) {
          flake.y = -10;
          flake.x = Math.random() * width;
        }
        if (flake.x > width + 10) flake.x = -10;
        if (flake.x < -10) flake.x = width + 10;
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    const handleVisibilityChange = () => {
      isPaused = document.hidden;
      if (!isPaused && rafId === null) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleResize = () => {
      initFlakes();
    };

    initFlakes();
    if (!isPaused) {
      rafId = window.requestAnimationFrame(drawFrame);
    }

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("resize", handleResize);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("resize", handleResize);
    };
  }, [enabled, isDark]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0"
    />
  );
}
