"use client";

import React, { useEffect, useRef } from "react";

interface LatioHeroBackgroundProps {
  className?: string;
  subtle?: boolean;
}

interface GalaxyStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  twinkleSpeed: number;
  isGold: boolean;
  isDiamond: boolean;
  inBand: boolean;
}

interface BokehMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  isGold: boolean;
}

interface ShootingStreak {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
  isGold: boolean;
}

/**
 * Rich Royal Milky Way & Metallic Champagne-Gold / Platinum-Sapphire Background:
 * - Deep royal cosmic velvet base (#020510 -> #0E2966)
 * - Vivid diagonal Milky Way nebula ribbons + flowing golden-sapphire light streams
 * - Dense sparkling champagne-gold & platinum stardust with abundant 4-point diamond flares
 * - Floating luxury bokeh light motes drifting organically across the entire viewport
 * - Lively multi-streak metallic shooting stars gliding across the galaxy
 * - Interactive cursor stardust illumination & light linkages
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
    let stars: GalaxyStar[] = [];
    let motes: BokehMote[] = [];
    let streaks: ShootingStreak[] = [];
    let nextStreakAt = 0.7;

    const bandYAt = (nx: number) => {
      return (
        height * (0.78 - nx * 0.54) +
        Math.sin(nx * Math.PI * 1.4) * (height * 0.08)
      );
    };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : 780;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const bandCount = subtle ? 110 : 260;
      const fieldCount = subtle ? 45 : 115;
      stars = [];

      // Dense shimmering Milky Way diagonal stardust stream
      for (let i = 0; i < bandCount; i++) {
        const nx = Math.random();
        const centerY = bandYAt(nx);
        const spread =
          (Math.random() + Math.random() + Math.random() - 1.5) *
          (height * 0.26);
        const x = nx * width;
        const y = centerY + spread;
        const distFromCore = Math.abs(spread) / (height * 0.26);
        const isGold = Math.random() < 0.48;
        const isDiamond = Math.random() < (distFromCore < 0.45 ? 0.19 : 0.08);

        stars.push({
          x,
          y,
          vx: (0.1 + Math.random() * 0.2) * (isGold ? 1.15 : 0.9),
          vy: -(0.05 + Math.random() * 0.1),
          r: isDiamond
            ? 1.6 + Math.random() * 1.25
            : 0.55 + Math.random() * (distFromCore < 0.4 ? 1.4 : 1.0),
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 1.6 + Math.random() * 2.8,
          isGold,
          isDiamond,
          inBand: true,
        });
      }

      // Rich surrounding field stars across entire Hero
      for (let i = 0; i < fieldCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        stars.push({
          x,
          y,
          vx: (Math.random() - 0.5) * 0.12,
          vy: (Math.random() - 0.5) * 0.12,
          r: 0.5 + Math.random() * 1.05,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 1.1 + Math.random() * 2.1,
          isGold: Math.random() < 0.36,
          isDiamond: Math.random() < 0.1,
          inBand: false,
        });
      }

      // Soft floating luxury golden & sapphire bokeh light motes
      const moteCount = subtle ? 10 : 24;
      motes = Array.from({ length: moteCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.35) * 0.22,
        vy: -(0.08 + Math.random() * 0.22),
        radius: 14 + Math.random() * 34,
        phase: Math.random() * Math.PI * 2,
        isGold: Math.random() < 0.52,
      }));
    };

    const spawnStreak = () => {
      const startNx = Math.random() * 0.65;
      const startX = startNx * width;
      const startY =
        bandYAt(startNx) + (Math.random() - 0.5) * (height * 0.42);
      const angle = -0.32 - Math.random() * 0.18;
      const speed = 8 + Math.random() * 6.5;
      streaks.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 120 + Math.random() * 150,
        life: 0,
        maxLife: 46 + Math.random() * 34,
        isGold: Math.random() < 0.62,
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

    const drawDiamondFlare = (
      x: number,
      y: number,
      size: number,
      alpha: number,
      isGold: boolean
    ) => {
      ctx.save();
      ctx.translate(x, y);

      const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 4.5);
      if (isGold) {
        halo.addColorStop(0, `rgba(255, 241, 200, ${(alpha * 0.92).toFixed(3)})`);
        halo.addColorStop(0.35, `rgba(232, 198, 122, ${(alpha * 0.46).toFixed(3)})`);
        halo.addColorStop(1, "rgba(232, 198, 122, 0)");
      } else {
        halo.addColorStop(0, `rgba(240, 249, 255, ${(alpha * 0.96).toFixed(3)})`);
        halo.addColorStop(0.35, `rgba(125, 211, 252, ${(alpha * 0.48).toFixed(3)})`);
        halo.addColorStop(1, "rgba(56, 189, 248, 0)");
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, size * 4.5, 0, Math.PI * 2);
      ctx.fill();

      const spikeLen = size * 5.6;
      const drawSpike = (rot: number, len: number) => {
        ctx.save();
        ctx.rotate(rot);
        const sg = ctx.createLinearGradient(-len, 0, len, 0);
        const midColor = isGold
          ? `rgba(255, 236, 184, ${(alpha * 0.96).toFixed(3)})`
          : `rgba(224, 242, 254, ${(alpha * 0.96).toFixed(3)})`;
        sg.addColorStop(0, "rgba(255,255,255,0)");
        sg.addColorStop(0.5, midColor);
        sg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = sg;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-len, 0);
        ctx.lineTo(len, 0);
        ctx.stroke();
        ctx.restore();
      };

      drawSpike(0, spikeLen);
      drawSpike(Math.PI / 2, spikeLen);
      drawSpike(Math.PI / 4, spikeLen * 0.5);
      drawSpike(-Math.PI / 4, spikeLen * 0.5);

      ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha + 0.15).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(0.95, size * 0.68), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawGalacticRibbon = (
      offsetY: number,
      amp: number,
      freq: number,
      speed: number,
      phase: number,
      colorA: string,
      colorB: string,
      colorC: string,
      lineWidth: number,
      glowBlur: number
    ) => {
      ctx.save();
      const grad = ctx.createLinearGradient(0, height * 0.85, width, height * 0.15);
      grad.addColorStop(0, colorA);
      grad.addColorStop(0.3, colorB);
      grad.addColorStop(0.7, colorC);
      grad.addColorStop(1, colorA);

      ctx.beginPath();
      const step = Math.max(20, Math.floor(width / 48));
      for (let x = -20; x <= width + step; x += step) {
        const nx = x / width;
        const spine = bandYAt(nx);
        const wave =
          Math.sin(nx * freq + time * speed + phase) * amp +
          Math.cos(nx * (freq * 0.58) - time * (speed * 0.72) + phase) *
            (amp * 0.48);
        const y = spine + offsetY + wave;
        if (x === -20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.shadowColor = colorB;
      ctx.shadowBlur = glowBlur;
      ctx.strokeStyle = grad;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        time += 0.017;
      }

      // Smooth cursor light aura
      if (mouse.active) {
        mouse.x += (mouse.tx - mouse.x) * 0.09;
        mouse.y += (mouse.ty - mouse.y) * 0.09;
        const cursorGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          300
        );
        cursorGlow.addColorStop(0, "rgba(243, 213, 141, 0.16)");
        cursorGlow.addColorStop(0.4, "rgba(65, 188, 255, 0.09)");
        cursorGlow.addColorStop(1, "rgba(2, 5, 16, 0)");
        ctx.fillStyle = cursorGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // 1. Floating Luxury Golden & Sapphire Bokeh Light Motes
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!prefersReduced) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -m.radius) {
            m.y = height + m.radius;
            m.x = Math.random() * width;
          }
          if (m.x < -m.radius) m.x = width + m.radius;
          if (m.x > width + m.radius) m.x = -m.radius;
        }
        const pulse = 0.5 + 0.5 * Math.sin(time * 1.1 + m.phase);
        const a = (0.04 + pulse * 0.065) * (subtle ? 0.65 : 1);
        const bg = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius);
        if (m.isGold) {
          bg.addColorStop(0, `rgba(246, 224, 166, ${a.toFixed(3)})`);
          bg.addColorStop(1, "rgba(246, 224, 166, 0)");
        } else {
          bg.addColorStop(0, `rgba(96, 185, 255, ${a.toFixed(3)})`);
          bg.addColorStop(1, "rgba(96, 185, 255, 0)");
        }
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Vivid Flowing Metallic Galactic Silk Ribbons (5 layered light streams)
      drawGalacticRibbon(
        -22,
        40,
        3.4,
        0.75,
        0.2,
        "rgba(232, 198, 122, 0)",
        "rgba(243, 213, 141, 0.5)",
        "rgba(125, 211, 252, 0.4)",
        1.8,
        16
      );
      drawGalacticRibbon(
        16,
        48,
        2.7,
        0.58,
        1.9,
        "rgba(65, 188, 255, 0)",
        "rgba(65, 188, 255, 0.42)",
        "rgba(250, 229, 178, 0.38)",
        1.45,
        14
      );
      drawGalacticRibbon(
        -56,
        32,
        4.1,
        0.92,
        3.5,
        "rgba(255, 245, 214, 0)",
        "rgba(255, 245, 214, 0.3)",
        "rgba(56, 189, 248, 0.28)",
        1.0,
        10
      );
      drawGalacticRibbon(
        54,
        36,
        2.2,
        0.5,
        5.1,
        "rgba(29, 109, 255, 0)",
        "rgba(96, 165, 250, 0.32)",
        "rgba(232, 198, 122, 0.28)",
        1.1,
        12
      );
      drawGalacticRibbon(
        0,
        22,
        4.8,
        1.1,
        1.1,
        "rgba(255, 248, 225, 0)",
        "rgba(246, 224, 166, 0.25)",
        "rgba(186, 230, 253, 0.25)",
        0.85,
        8
      );

      // 3. Shimmering Stardust, Constellation Filaments near Cursor & Diamond Flares
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReduced) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x > width + 24) {
            s.x = -20;
            if (s.inBand) {
              s.y = bandYAt(0) + (Math.random() - 0.5) * (height * 0.44);
            }
          }
          if (s.x < -24) s.x = width + 20;
          if (s.y < -24) s.y = height + 20;
          if (s.y > height + 24) s.y = -20;
        }

        const twinkle =
          0.4 + 0.6 * (0.5 + 0.5 * Math.sin(time * s.twinkleSpeed + s.phase));

        let boost = 0;
        if (mouse.active) {
          const md = Math.hypot(s.x - mouse.x, s.y - mouse.y);
          if (md < 190) {
            boost = (1 - md / 190) * 0.6;
            // Fine metallic filament linking hovered stardust
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = s.isGold
              ? `rgba(242, 213, 145, ${(boost * 0.28).toFixed(3)})`
              : `rgba(125, 211, 252, ${(boost * 0.28).toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }

        const alpha = Math.min(1, twinkle * (s.inBand ? 0.94 : 0.66) + boost);

        if (s.isDiamond) {
          drawDiamondFlare(
            s.x,
            s.y,
            s.r * (0.85 + twinkle * 0.42 + boost * 0.45),
            alpha,
            s.isGold
          );
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * (1 + boost * 0.55), 0, Math.PI * 2);
          ctx.fillStyle = s.isGold
            ? `rgba(248, 224, 164, ${alpha.toFixed(3)})`
            : `rgba(196, 232, 255, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // 4. Lively Periodic Metallic Shooting Light Streaks (multiple streaks alive)
      if (!prefersReduced && !subtle) {
        if (time >= nextStreakAt) {
          spawnStreak();
          nextStreakAt = time + 1.15 + Math.random() * 1.45;
        }

        for (let i = streaks.length - 1; i >= 0; i--) {
          const st = streaks[i];
          st.x += st.vx;
          st.y += st.vy;
          st.life += 1;

          const progress = st.life / st.maxLife;
          const fade =
            progress < 0.2
              ? progress / 0.2
              : Math.max(0, 1 - (progress - 0.2) / 0.8);

          const speed = Math.hypot(st.vx, st.vy) || 1;
          const tailX = st.x - (st.vx / speed) * st.length;
          const tailY = st.y - (st.vy / speed) * st.length;

          const sg = ctx.createLinearGradient(tailX, tailY, st.x, st.y);
          if (st.isGold) {
            sg.addColorStop(0, "rgba(232, 198, 122, 0)");
            sg.addColorStop(0.62, `rgba(243, 213, 141, ${(fade * 0.62).toFixed(3)})`);
            sg.addColorStop(1, `rgba(255, 250, 235, ${(fade * 0.99).toFixed(3)})`);
          } else {
            sg.addColorStop(0, "rgba(65, 188, 255, 0)");
            sg.addColorStop(0.62, `rgba(125, 211, 252, ${(fade * 0.62).toFixed(3)})`);
            sg.addColorStop(1, `rgba(255, 255, 255, ${(fade * 0.99).toFixed(3)})`);
          }

          ctx.save();
          ctx.strokeStyle = sg;
          ctx.lineWidth = 2.0;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(st.x, st.y);
          ctx.stroke();

          drawDiamondFlare(st.x, st.y, 1.6, fade * 0.96, st.isGold);
          ctx.restore();

          if (st.life >= st.maxLife) {
            streaks.splice(i, 1);
          }
        }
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
      {/* 1. Deep Royal Midnight Velvet Base */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_95%_88%_at_72%_44%,#0E2866_0%,#05102C_46%,#020510_100%)]" />

      {/* 2. Vivid Diagonal Milky Way Nebula Clouds (Sapphire + Champagne Gold) */}
      <div className="animate-silk-a absolute -left-[12%] top-[22%] h-[380px] w-[132%] -rotate-[22deg] bg-[linear-gradient(90deg,transparent_0%,rgba(29,109,255,0.26)_22%,rgba(232,198,122,0.22)_48%,rgba(65,188,255,0.32)_72%,transparent_100%)] blur-[72px]" />
      <div className="animate-silk-b absolute -left-[8%] top-[36%] h-[230px] w-[124%] -rotate-[22deg] bg-[linear-gradient(90deg,transparent_5%,rgba(246,226,179,0.18)_35%,rgba(125,211,252,0.24)_65%,transparent_95%)] blur-[48px]" />

      {/* 3. Sculptural Focal Glow behind Right Emblem Stage */}
      <div className="animate-silk-a absolute right-[6%] top-1/2 h-[600px] w-[600px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(29,109,255,0.38)_0%,rgba(232,198,122,0.14)_44%,transparent_72%)] blur-3xl" />

      {/* 4. Living Galaxy, Bokeh, Diamond Glints & Multi-Streak Shooting Stars Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* 5. Soft Bottom Vignette */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#020510] to-transparent" />
    </div>
  );
}
