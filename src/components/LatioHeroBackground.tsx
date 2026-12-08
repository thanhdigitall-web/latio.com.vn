"use client";

import React, { useEffect, useRef } from "react";

interface LatioHeroBackgroundProps {
  className?: string;
  subtle?: boolean;
}

interface StarPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  z: number;
  r: number;
}

/**
 * Cinema-grade Luxury Sapphire Background — elevated flagship evolution of LATIO.vn:
 * - Deep obsidian-sapphire canvas (#020612 -> #071942)
 * - Smooth 60fps flowing silk-light sapphire waves (architectural volumetric ribbons)
 * - Ultra-fine multi-depth optical constellation reacting gently to cursor gravity
 * - Zero harsh neon, zero cluttered grid lines
 */
export function LatioHeroBackground({
  className = "",
  subtle = false,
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
    let time = 0;
    const mouse = { x: -1000, y: -1000, tx: -1000, ty: -1000, active: false };
    let stars: StarPoint[] = [];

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

      const count = subtle ? 26 : Math.min(48, Math.max(24, Math.floor((width * height) / 26000)));
      stars = Array.from({ length: count }, () => {
        const z = 0.35 + Math.random() * 0.65;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.24 * z,
          vy: (Math.random() - 0.5) * 0.24 * z,
          z,
          r: 0.6 + z * 1.15,
        };
      });
    };

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= width && y >= 0 && y <= height) {
        mouse.tx = x;
        mouse.ty = y;
        if (!mouse.active) {
          mouse.x = x;
          mouse.y = y;
        }
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });

    const drawSilkWave = (
      yBaseRatio: number,
      amp: number,
      freq: number,
      speed: number,
      phase: number,
      strokeStart: string,
      strokeMid: string,
      strokeEnd: string,
      lineWidth: number,
      fillAlpha: number
    ) => {
      const yBase = height * yBaseRatio;
      const grad = ctx.createLinearGradient(0, yBase - amp, width, yBase + amp);
      grad.addColorStop(0, strokeStart);
      grad.addColorStop(0.55, strokeMid);
      grad.addColorStop(1, strokeEnd);

      ctx.beginPath();
      const step = Math.max(24, Math.floor(width / 42));
      for (let x = 0; x <= width + step; x += step) {
        const nx = x / width;
        const y =
          yBase +
          Math.sin(nx * freq + time * speed + phase) * amp +
          Math.cos(nx * (freq * 0.62) - time * (speed * 0.7) + phase) *
            (amp * 0.45);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.strokeStyle = grad;
      ctx.lineWidth = lineWidth;
      ctx.stroke();

      if (fillAlpha > 0) {
        ctx.lineTo(width + step, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        const fillGrad = ctx.createLinearGradient(0, yBase - amp, 0, height);
        fillGrad.addColorStop(0, `rgba(29, 109, 255, ${fillAlpha})`);
        fillGrad.addColorStop(0.6, `rgba(10, 35, 92, ${(fillAlpha * 0.4).toFixed(3)})`);
        fillGrad.addColorStop(1, "rgba(2, 6, 18, 0)");
        ctx.fillStyle = fillGrad;
        ctx.fill();
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        time += 0.008;
      }

      // Smooth cursor interpolation
      if (mouse.active) {
        mouse.x += (mouse.tx - mouse.x) * 0.08;
        mouse.y += (mouse.ty - mouse.y) * 0.08;
        const glow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          300
        );
        glow.addColorStop(0, "rgba(65, 188, 255, 0.11)");
        glow.addColorStop(0.45, "rgba(29, 109, 255, 0.045)");
        glow.addColorStop(1, "rgba(2, 6, 18, 0)");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      // Sculptural flowing liquid-sapphire silk ribbons
      drawSilkWave(
        0.64,
        54,
        3.2,
        0.65,
        0.4,
        "rgba(29, 109, 255, 0.02)",
        "rgba(65, 188, 255, 0.24)",
        "rgba(29, 109, 255, 0.03)",
        1.25,
        0.065
      );
      drawSilkWave(
        0.72,
        42,
        2.6,
        0.48,
        2.1,
        "rgba(65, 188, 255, 0.02)",
        "rgba(147, 197, 253, 0.18)",
        "rgba(59, 130, 246, 0.02)",
        1,
        0.045
      );
      drawSilkWave(
        0.54,
        68,
        2.2,
        0.38,
        4.0,
        "rgba(29, 109, 255, 0)",
        "rgba(56, 189, 248, 0.14)",
        "rgba(29, 109, 255, 0)",
        0.9,
        0
      );

      // Refined optical constellation points & whisper-thin links
      for (let i = 0; i < stars.length; i++) {
        const p = stars[i];
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        for (let j = i + 1; j < stars.length; j++) {
          const q = stars[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          const maxDist = 140 * ((p.z + q.z) * 0.5);
          if (dist < maxDist) {
            const a = (1 - dist / maxDist) * 0.15 * Math.min(p.z, q.z);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(148, 197, 255, ${a.toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }

        if (mouse.active) {
          const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (md < 180) {
            const ma = (1 - md / 180) * 0.28 * p.z;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(125, 211, 252, ${ma.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(219, 234, 254, ${(0.22 + p.z * 0.45).toFixed(2)})`;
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
      window.removeEventListener("mousemove", onMove);
    };
  }, [subtle]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* 1. Deep Obsidian-Sapphire Studio Base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_80%_at_70%_48%,#0B245E_0%,#051029_50%,#020612_100%)]" />

      {/* 2. Sculptural Atmospheric Light Depth */}
      <div className="animate-silk-a absolute right-[6%] top-1/2 h-[580px] w-[580px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(29,109,255,0.28)_0%,rgba(65,188,255,0.08)_45%,transparent_72%)] blur-3xl" />
      <div className="animate-silk-b absolute -bottom-44 -left-32 h-[480px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(15,48,128,0.35)_0%,transparent_70%)] blur-3xl" />

      {/* 3. Fluid Silk Waves + Optical Constellation Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* 4. Subtle Vignette Finish */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#020612] to-transparent" />
    </div>
  );
}
