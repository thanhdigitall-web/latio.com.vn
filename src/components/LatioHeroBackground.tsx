"use client";

import React, { useEffect, useRef } from "react";

interface LatioHeroBackgroundProps {
  className?: string;
  subtle?: boolean;
}

interface GalaxyStar {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
  twinkleSpeed: number;
  isGold: boolean;
  isDiamond: boolean;
  inBand: boolean;
}

interface GalaxyDust {
  nx: number; // vị trí dọc dải ngân hà (0..1)
  offset: number; // khoảng lệch khỏi trục dải
  z: number; // độ sâu 0.25..1 (gần = nhanh, to, sáng)
  phase: number;
  isGold: boolean;
}

interface NebulaCloud {
  nx: number;
  offset: number;
  radius: number;
  speed: number;
  phase: number;
  sprite: HTMLCanvasElement;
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
 * Royal Milky Way & Metallic Champagne-Gold / Platinum-Sapphire Background:
 * - Deep obsidian-sapphire cosmic velvet base (#020510 -> #0A1D4D)
 * - Vivid sweeping diagonal Milky Way galaxy nebula & metallic light ribbons
 * - 260+ twinkling champagne-gold, platinum-white & ice-sapphire stardust particles
 * - 4-point diamond metallic sparkle flares (hiệu ứng ánh kim quý phái)
 * - Periodic delicate metallic shooting light streaks gliding along the galaxy arc
 * - Smooth interactive cursor stardust illumination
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

    // Giảm chuyển động: vẫn sống động nhưng chậm & êm hơn, không dừng hẳn
    const motionScale = prefersReduced ? 0.45 : 1;
    let animId = 0;
    let running = false;
    let inView = true;
    let width = 0;
    let height = 0;
    let time = 0;
    const mouse = { x: -1000, y: -1000, tx: -1000, ty: -1000, active: false };
    let stars: GalaxyStar[] = [];
    let dust: GalaxyDust[] = [];
    let clouds: NebulaCloud[] = [];
    let streaks: ShootingStreak[] = [];
    let nextStreakAt = 1.4;

    const bandYAt = (nx: number) => {
      // Sweeping diagonal Milky Way spine from lower-left (0.78) to upper-right (0.24)
      return (
        height * (0.78 - nx * 0.54) +
        Math.sin(nx * Math.PI * 1.4 + time * 0.06) * (height * 0.08)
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

      const density = width < 768 ? 0.55 : width < 1280 ? 0.8 : 1;
      const bandCount = Math.round((subtle ? 95 : 210) * density);
      const fieldCount = Math.round((subtle ? 40 : 85) * density);
      const dustCount = Math.round((subtle ? 260 : 620) * density);
      stars = [];

      // Bụi ngân hà nhiều tầng sâu, chảy dọc theo dải
      dust = [];
      for (let i = 0; i < dustCount; i++) {
        const g =
          (Math.random() + Math.random() + Math.random() + Math.random() - 2) / 2;
        dust.push({
          nx: Math.random(),
          offset: g * height * 0.26,
          z: 0.25 + Math.random() * 0.75,
          phase: Math.random() * Math.PI * 2,
          isGold: Math.random() < 0.5,
        });
      }

      // Đám tinh vân mềm trôi chậm theo dải (vẽ sẵn thành sprite cho nhẹ máy)
      const palette = [
        ["rgba(65,140,255,0.34)", "rgba(29,109,255,0)"],
        ["rgba(243,213,141,0.26)", "rgba(232,198,122,0)"],
        ["rgba(125,211,252,0.28)", "rgba(56,189,248,0)"],
        ["rgba(168,140,255,0.2)", "rgba(120,90,255,0)"],
        ["rgba(255,236,190,0.22)", "rgba(255,236,190,0)"],
      ];
      clouds = [];
      const cloudCount = subtle ? 4 : 7;
      for (let i = 0; i < cloudCount; i++) {
        const radius = (subtle ? 160 : 220) + Math.random() * 200;
        const sprite = document.createElement("canvas");
        sprite.width = sprite.height = Math.ceil(radius * 2);
        const sc = sprite.getContext("2d");
        if (sc) {
          const [c0, c1] = palette[i % palette.length];
          const g = sc.createRadialGradient(radius, radius, 0, radius, radius, radius);
          g.addColorStop(0, c0);
          g.addColorStop(1, c1);
          sc.fillStyle = g;
          sc.fillRect(0, 0, radius * 2, radius * 2);
        }
        clouds.push({
          nx: i / cloudCount + Math.random() * 0.1,
          offset: (Math.random() - 0.5) * height * 0.2,
          radius,
          speed: 0.006 + Math.random() * 0.008,
          phase: Math.random() * Math.PI * 2,
          sprite,
        });
      }

      // Dense shimmering Milky Way diagonal stardust stream
      for (let i = 0; i < bandCount; i++) {
        const nx = Math.random();
        const centerY = bandYAt(nx);
        // Gaussian-like spread around the galaxy spine
        const spread =
          (Math.random() + Math.random() + Math.random() - 1.5) *
          (height * 0.24);
        const x = nx * width;
        const y = centerY + spread;
        const distFromCore = Math.abs(spread) / (height * 0.24);
        const isGold = Math.random() < 0.44;
        const isDiamond = Math.random() < (distFromCore < 0.45 ? 0.14 : 0.05);

        stars.push({
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (0.08 + Math.random() * 0.16) * (isGold ? 1.1 : 0.85),
          vy: -(0.04 + Math.random() * 0.09),
          r: isDiamond
            ? 1.5 + Math.random() * 1.1
            : 0.5 + Math.random() * (distFromCore < 0.4 ? 1.35 : 0.95),
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 1.4 + Math.random() * 2.6,
          isGold,
          isDiamond,
          inBand: true,
        });
      }

      // Ambient deep-space background stars
      for (let i = 0; i < fieldCount; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        stars.push({
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (Math.random() - 0.5) * 0.08,
          vy: (Math.random() - 0.5) * 0.08,
          r: 0.45 + Math.random() * 0.9,
          phase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.9 + Math.random() * 1.8,
          isGold: Math.random() < 0.28,
          isDiamond: Math.random() < 0.06,
          inBand: false,
        });
      }
    };

    const spawnStreak = () => {
      const startNx = Math.random() * 0.55;
      const startX = startNx * width;
      const startY =
        bandYAt(startNx) + (Math.random() - 0.5) * (height * 0.22);
      const angle = -0.34 - Math.random() * 0.16; // Sweeping up-right along galaxy
      const speed = 7.5 + Math.random() * 5.5;
      streaks.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 110 + Math.random() * 130,
        life: 0,
        maxLife: 48 + Math.random() * 32,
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

      // Soft metallic halo
      const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, size * 4.2);
      if (isGold) {
        halo.addColorStop(0, `rgba(255, 241, 200, ${(alpha * 0.9).toFixed(3)})`);
        halo.addColorStop(0.35, `rgba(232, 198, 122, ${(alpha * 0.42).toFixed(3)})`);
        halo.addColorStop(1, "rgba(232, 198, 122, 0)");
      } else {
        halo.addColorStop(0, `rgba(240, 249, 255, ${(alpha * 0.95).toFixed(3)})`);
        halo.addColorStop(0.35, `rgba(125, 211, 252, ${(alpha * 0.45).toFixed(3)})`);
        halo.addColorStop(1, "rgba(56, 189, 248, 0)");
      }
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 0, size * 4.2, 0, Math.PI * 2);
      ctx.fill();

      // 4-point luxury jewelry glint spikes
      const spikeLen = size * 5.2;
      const drawSpike = (rot: number, len: number) => {
        ctx.save();
        ctx.rotate(rot);
        const sg = ctx.createLinearGradient(-len, 0, len, 0);
        const midColor = isGold
          ? `rgba(255, 236, 184, ${(alpha * 0.95).toFixed(3)})`
          : `rgba(224, 242, 254, ${(alpha * 0.95).toFixed(3)})`;
        sg.addColorStop(0, "rgba(255,255,255,0)");
        sg.addColorStop(0.5, midColor);
        sg.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = sg;
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.moveTo(-len, 0);
        ctx.lineTo(len, 0);
        ctx.stroke();
        ctx.restore();
      };

      drawSpike(0, spikeLen);
      drawSpike(Math.PI / 2, spikeLen);
      drawSpike(Math.PI / 4, spikeLen * 0.48);
      drawSpike(-Math.PI / 4, spikeLen * 0.48);

      // Pure bright center core
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha + 0.15).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(0.9, size * 0.65), 0, Math.PI * 2);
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
      grad.addColorStop(0.32, colorB);
      grad.addColorStop(0.68, colorC);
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

      time += 0.016 * motionScale;

      // 0. Tinh vân trôi & thở nhẹ theo dải ngân hà
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const c of clouds) {
        c.nx += (c.speed * motionScale) / 60;
        if (c.nx > 1.25) c.nx = -0.25;
        const cx = c.nx * width;
        const cy = bandYAt(c.nx) + c.offset + Math.sin(time * 0.4 + c.phase) * 18;
        const breathe = 1 + Math.sin(time * 0.35 + c.phase) * 0.14;
        const r = c.radius * breathe;
        ctx.globalAlpha = 0.75 + Math.sin(time * 0.5 + c.phase) * 0.25;
        ctx.drawImage(c.sprite, cx - r, cy - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;

      // 0b. Lõi thiên hà xoay chậm, sáng nhịp thở
      const coreNx = 0.64 + Math.sin(time * 0.05) * 0.04;
      const coreX = coreNx * width;
      const coreY = bandYAt(coreNx);
      const pulse = 1 + Math.sin(time * 0.6) * 0.08;
      ctx.translate(coreX, coreY);
      ctx.rotate(-0.42 + time * 0.03);
      ctx.scale(1, 0.38);
      const coreR = Math.min(width, 1400) * 0.22 * pulse;
      const core = ctx.createRadialGradient(0, 0, 0, 0, 0, coreR);
      core.addColorStop(0, "rgba(255, 244, 214, 0.30)");
      core.addColorStop(0.18, "rgba(243, 213, 141, 0.16)");
      core.addColorStop(0.5, "rgba(65, 140, 255, 0.10)");
      core.addColorStop(1, "rgba(2, 5, 16, 0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(0, 0, coreR, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 0c. Bụi ngân hà nhiều tầng sâu chảy dọc dải (thị sai)
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.nx += (0.00018 + d.z * 0.00055) * motionScale;
        if (d.nx > 1.04) d.nx = -0.04;
        const x = d.nx * width;
        const y =
          bandYAt(d.nx) +
          d.offset * (1 + Math.sin(time * 0.2 + d.phase) * 0.04);
        const tw = 0.55 + 0.45 * Math.sin(time * (1.2 + d.z * 2) + d.phase);
        const a = (0.12 + d.z * 0.5) * tw;
        ctx.fillStyle = d.isGold
          ? `rgba(250, 226, 170, ${a.toFixed(3)})`
          : `rgba(200, 230, 255, ${a.toFixed(3)})`;
        const sz = 0.35 + d.z * 0.95;
        ctx.fillRect(x, y, sz, sz);
      }

      // Smooth cursor interpolation
      if (mouse.active) {
        mouse.x += (mouse.tx - mouse.x) * 0.08;
        mouse.y += (mouse.ty - mouse.y) * 0.08;
        const cursorGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          280
        );
        cursorGlow.addColorStop(0, "rgba(243, 213, 141, 0.13)");
        cursorGlow.addColorStop(0.4, "rgba(65, 188, 255, 0.075)");
        cursorGlow.addColorStop(1, "rgba(2, 5, 16, 0)");
        ctx.fillStyle = cursorGlow;
        ctx.fillRect(0, 0, width, height);
      }

      // 1. Vivid Flowing Metallic Galactic Silk Ribbons (Gold + Platinum + Sapphire)
      drawGalacticRibbon(
        -18,
        36,
        3.4,
        0.7,
        0.2,
        "rgba(232, 198, 122, 0)",
        "rgba(243, 213, 141, 0.42)",
        "rgba(125, 211, 252, 0.34)",
        1.6,
        14
      );
      drawGalacticRibbon(
        14,
        44,
        2.7,
        0.52,
        1.9,
        "rgba(65, 188, 255, 0)",
        "rgba(65, 188, 255, 0.36)",
        "rgba(250, 229, 178, 0.32)",
        1.3,
        12
      );
      drawGalacticRibbon(
        -48,
        28,
        4.1,
        0.85,
        3.5,
        "rgba(255, 245, 214, 0)",
        "rgba(255, 245, 214, 0.24)",
        "rgba(56, 189, 248, 0.22)",
        0.9,
        8
      );
      drawGalacticRibbon(
        48,
        32,
        2.2,
        0.45,
        5.1,
        "rgba(29, 109, 255, 0)",
        "rgba(96, 165, 250, 0.26)",
        "rgba(232, 198, 122, 0.22)",
        1.0,
        10
      );

      // 2. Shimmering Milky Way Stardust & Diamond Glints
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        {
          s.x += s.vx * motionScale;
          s.y += s.vy * motionScale;
          if (s.x > width + 24) {
            s.x = -20;
            if (s.inBand) {
              s.y = bandYAt(0) + (Math.random() - 0.5) * (height * 0.42);
            }
          }
          if (s.x < -24) s.x = width + 20;
          if (s.y < -24) s.y = height + 20;
          if (s.y > height + 24) s.y = -20;
        }

        const twinkle =
          0.42 + 0.58 * (0.5 + 0.5 * Math.sin(time * s.twinkleSpeed + s.phase));

        let boost = 0;
        if (mouse.active) {
          const md = Math.hypot(s.x - mouse.x, s.y - mouse.y);
          if (md < 180) {
            boost = (1 - md / 180) * 0.55;
          }
        }

        const alpha = Math.min(1, twinkle * (s.inBand ? 0.92 : 0.6) + boost);

        if (s.isDiamond) {
          drawDiamondFlare(
            s.x,
            s.y,
            s.r * (0.85 + twinkle * 0.4 + boost * 0.45),
            alpha,
            s.isGold
          );
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * (1 + boost * 0.5), 0, Math.PI * 2);
          ctx.fillStyle = s.isGold
            ? `rgba(248, 224, 164, ${alpha.toFixed(3)})`
            : `rgba(196, 232, 255, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      // 3. Periodic Delicate Metallic Shooting Light Streaks (Vệt sáng ánh kim)
      {
        if (time >= nextStreakAt) {
          spawnStreak();
          nextStreakAt =
            time + (subtle ? 3.2 : 1.1) + Math.random() * (subtle ? 3.5 : 2.2);
        }

        for (let i = streaks.length - 1; i >= 0; i--) {
          const st = streaks[i];
          st.x += st.vx * motionScale;
          st.y += st.vy * motionScale;
          st.life += motionScale;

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
            sg.addColorStop(0.65, `rgba(243, 213, 141, ${(fade * 0.55).toFixed(3)})`);
            sg.addColorStop(1, `rgba(255, 250, 235, ${(fade * 0.98).toFixed(3)})`);
          } else {
            sg.addColorStop(0, "rgba(65, 188, 255, 0)");
            sg.addColorStop(0.65, `rgba(125, 211, 252, ${(fade * 0.55).toFixed(3)})`);
            sg.addColorStop(1, `rgba(255, 255, 255, ${(fade * 0.98).toFixed(3)})`);
          }

          ctx.save();
          ctx.strokeStyle = sg;
          ctx.lineWidth = 1.8;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(st.x, st.y);
          ctx.stroke();

          // Luminous diamond head on shooting streak
          drawDiamondFlare(st.x, st.y, 1.45, fade * 0.95, st.isGold);
          ctx.restore();

          if (st.life >= st.maxLife) {
            streaks.splice(i, 1);
          }
        }
      }

      if (running) {
        animId = requestAnimationFrame(render);
      }
    };

    // Chỉ chạy khi hero đang trên màn hình & tab đang mở - tiết kiệm pin/CPU
    const start = () => {
      if (running || !inView || document.hidden) return;
      running = true;
      animId = requestAnimationFrame(render);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(animId);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
        else stop();
      },
      { threshold: 0 }
    );
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);

    render();
    start();

    return () => {
      stop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_95%_88%_at_72%_44%,#0C2359_0%,#05102C_46%,#020510_100%)]" />

      {/* 2. Sweeping Diagonal Milky Way Nebula Glow (Sapphire + Champagne Gold) */}
      <div className="animate-silk-a absolute -left-[12%] top-[24%] h-[360px] w-[130%] -rotate-[22deg] bg-[linear-gradient(90deg,transparent_0%,rgba(29,109,255,0.2)_22%,rgba(232,198,122,0.16)_48%,rgba(65,188,255,0.26)_72%,transparent_100%)] blur-[72px]" />
      <div className="animate-silk-b absolute -left-[8%] top-[36%] h-[210px] w-[122%] -rotate-[22deg] bg-[linear-gradient(90deg,transparent_5%,rgba(246,226,179,0.13)_35%,rgba(125,211,252,0.18)_65%,transparent_95%)] blur-[48px]" />

      {/* 3. Sculptural Focal Glow behind Right Orbital Monolith */}
      <div className="animate-silk-a absolute right-[6%] top-1/2 h-[580px] w-[580px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(29,109,255,0.32)_0%,rgba(232,198,122,0.1)_42%,transparent_72%)] blur-3xl" />

      {/* 4. Living Galaxy, Stardust, Diamond Glints & Shooting Light Streaks Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* 5. Soft Bottom Vignette */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#020510] to-transparent" />
    </div>
  );
}
