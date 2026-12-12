"use client";

import { useEffect, useRef } from "react";
import { getThemeMeta } from "@/data/themes";
import { useTheme } from "./ThemeProvider";

interface ParticleNode {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  accent: boolean;
}

export function SciFiCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const current = getThemeMeta(theme);
    const isLight = current.mode === "light";
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let mouseX = width * 0.5;
    let mouseY = height * 0.4;
    let rafId = 0;

    const count = Math.min(48, Math.max(22, Math.floor((width * height) / 26000)));
    const nodes: ParticleNode[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.4 + Math.random() * 0.8,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      accent: i % 5 === 0,
    }));

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      ctx.save();
      ctx.strokeStyle = `rgba(${current.accentRgb}, ${isLight ? 0.14 : 0.08})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(
        width * 0.65 + (mouseX - width * 0.5) * 0.02,
        height * 0.5 + (mouseY - height * 0.5) * 0.02,
        Math.max(260, width * 0.34),
        Math.max(140, height * 0.26),
        -0.18,
        0,
        Math.PI * 2
      );
      ctx.stroke();

      ctx.strokeStyle = `rgba(${current.secondaryRgb}, ${isLight ? 0.12 : 0.06})`;
      ctx.beginPath();
      ctx.ellipse(
        width * 0.65 - (mouseX - width * 0.5) * 0.015,
        height * 0.5 - (mouseY - height * 0.5) * 0.015,
        Math.max(320, width * 0.42),
        Math.max(180, height * 0.34),
        0.12,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      ctx.restore();

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        if (!reducedMotion) {
          p.x += p.vx * p.z;
          p.y += p.vy * p.z;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        const parallaxX = (mouseX - width * 0.5) * 0.018 * p.z;
        const parallaxY = (mouseY - height * 0.5) * 0.018 * p.z;
        const px = p.x + parallaxX;
        const py = p.y + parallaxY;

        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const qx = q.x + (mouseX - width * 0.5) * 0.018 * q.z;
          const qy = q.y + (mouseY - height * 0.5) * 0.018 * q.z;
          const dx = px - qx;
          const dy = py - qy;
          const dist = Math.hypot(dx, dy);

          if (dist < 145) {
            const alpha = (1 - dist / 145) * (isLight ? 0.16 : 0.14);
            ctx.strokeStyle =
              p.accent || q.accent
                ? `rgba(${current.accentRgb}, ${alpha})`
                : `rgba(${current.nodeRgb}, ${alpha * 0.5})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(qx, qy);
            ctx.stroke();
          }
        }

        ctx.fillStyle = p.accent
          ? `rgba(${current.accentRgb}, ${isLight ? 0.8 : 0.72})`
          : `rgba(${current.nodeRgb}, ${isLight ? 0.28 : 0.35})`;
        ctx.beginPath();
        ctx.arc(px, py, p.accent ? 1.8 : 1.2, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
