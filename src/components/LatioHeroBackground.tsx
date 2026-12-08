"use client";

import React, { useEffect, useRef } from "react";

interface LatioHeroBackgroundProps {
  className?: string;
  density?: number;
}

interface DepthNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  z: number; // 0.35 (far) to 1.0 (near) for parallax & optical depth
  radius: number;
  alpha: number;
}

/**
 * Elevated luxury evolution of LATIO.vn's signature dark sapphire constellation background:
 * - Deep Royal Midnight Sapphire base (#03091A -> #061331)
 * - Layered volumetric sapphire & ice-cobalt studio light depth (no harsh neon)
 * - Multi-depth optical particle constellation with silky mouse proximity refraction
 * - Subtle precision horizon meridian arcs & fine architectural sheen
 */
export function LatioHeroBackground({
  className = "",
  density = 62,
}: LatioHeroBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let width = 0;
    let height = 0;
    const mouse = { x: -1000, y: -1000, active: false };
    let nodes: DepthNode[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : 760;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(
        density,
        Math.max(28, Math.floor((width * height) / 19000))
      );

      nodes = Array.from({ length: targetCount }, () => {
        const z = 0.35 + Math.random() * 0.65;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.34 * z,
          vy: (Math.random() - 0.5) * 0.34 * z,
          z,
          radius: 0.7 + z * 1.45,
          alpha: 0.22 + z * 0.58,
        };
      });
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active =
        mouse.x >= 0 &&
        mouse.x <= width &&
        mouse.y >= 0 &&
        mouse.y <= height;
    };

    const onMouseLeave = () => {
      mouse.active = false;
      mouse.x = -1000;
      mouse.y = -1000;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    canvas.parentElement?.addEventListener("mouseleave", onMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Soft cursor optical spotlight directly on canvas for butter-smooth depth
      if (mouse.active) {
        const grad = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          260
        );
        grad.addColorStop(0, "rgba(56, 189, 248, 0.12)");
        grad.addColorStop(0.45, "rgba(29, 109, 255, 0.055)");
        grad.addColorStop(1, "rgba(29, 109, 255, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        // Constellation geometric links between nearby depth-compatible nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = 135 * ((p.z + q.z) * 0.55);

          if (dist < maxDist) {
            const strength = (1 - dist / maxDist) * 0.22 * Math.min(p.z, q.z);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(125, 195, 255, ${strength.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Cursor light links
        if (mouse.active) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < 185) {
            const mStrength = (1 - mdist / 185) * 0.38 * p.z;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(65, 188, 255, ${mStrength.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }

        // Draw crisp glowing sapphire-white node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          p.z > 0.75
            ? `rgba(186, 230, 253, ${p.alpha.toFixed(2)})`
            : `rgba(96, 165, 250, ${(p.alpha * 0.75).toFixed(2)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      canvas.parentElement?.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [density]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* 1. Deep Royal Midnight Sapphire Architectural Base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_85%_at_72%_46%,#0A235C_0%,#05102B_48%,#030817_100%)]" />

      {/* 2. Volumetric Studio Light Blobs (elevated, silky, zero harsh neon) */}
      <div className="animate-silk-a absolute -right-24 top-1/2 h-[640px] w-[640px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(29,109,255,0.34)_0%,rgba(65,188,255,0.12)_42%,transparent_72%)] blur-3xl" />
      <div className="animate-silk-b absolute -bottom-44 -left-32 h-[540px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.22)_0%,rgba(79,70,229,0.12)_48%,transparent_74%)] blur-3xl" />
      <div
        className="animate-silk-a absolute left-1/3 -top-36 h-[380px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.12)_0%,transparent_70%)] blur-3xl"
        style={{ animationDelay: "-7s" }}
      />

      {/* 3. Ultra-fine Architectural Perspective Hairlines & Horizon Sweep */}
      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 197, 255, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 197, 255, 0.14) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 62% 50%, black 25%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 62% 50%, black 25%, transparent 85%)",
        }}
      />

      {/* 4. Subtle Traveling Sapphire Light Beams */}
      <div className="animate-draft-x absolute left-0 top-[216px] h-px w-72 bg-gradient-to-r from-transparent via-[#41BCFF]/60 to-transparent" />
      <div
        className="animate-draft-x absolute left-0 bottom-[144px] h-px w-60 bg-gradient-to-r from-transparent via-[#1D6DFF]/50 to-transparent"
        style={{ animationDelay: "-5.5s", animationDuration: "13s" }}
      />

      {/* 5. Multi-Depth Optical Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* 6. Subtle Top/Bottom Architectural Vignette Edge */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030817]/80 to-transparent" />
    </div>
  );
}
