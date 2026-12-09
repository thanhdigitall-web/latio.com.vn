"use client";

import React, { useEffect, useRef } from "react";

interface LatioInfinityRibbonProps {
  className?: string;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface QuadFace {
  p0: { x: number; y: number };
  p1: { x: number; y: number };
  p2: { x: number; y: number };
  p3: { x: number; y: number };
  avgZ: number;
  strand: 0 | 1;
  uNorm: number;
  facing: number;
  spec: number;
  edgeHighlight: number;
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function rotate3D(v: Vec3, rx: number, ry: number, rz: number): Vec3 {
  // Rotate around Y
  const cy = Math.cos(ry);
  const sy = Math.sin(ry);
  const x1 = v.x * cy + v.z * sy;
  const z1 = -v.x * sy + v.z * cy;
  const y1 = v.y;

  // Rotate around X
  const cx = Math.cos(rx);
  const sx = Math.sin(rx);
  const y2 = y1 * cx - z1 * sx;
  const z2 = y1 * sx + z1 * cx;
  const x2 = x1;

  // Rotate around Z
  const cz = Math.cos(rz);
  const sz = Math.sin(rz);
  return {
    x: x2 * cz - y2 * sz,
    y: x2 * sz + y2 * cz,
    z: z2,
  };
}

/**
 * Deconstructs the LATIO hexagonal twin-band emblem into a sculptural 3D Double Silk Ribbon
 * flowing infinitely along a spatial Figure-8 / Möbius infinity loop (lượn vòng trong vô hạn).
 * - True 3D Z-sorted quad shading (authentic over/under occlusion)
 * - Dual parallel silk strands preserving LATIO's signature cyan -> royal-cobalt DNA
 * - Metallic champagne-gold specular rim glints & flowing energy light pulses
 */
export function LatioInfinityRibbon({
  className = "",
}: LatioInfinityRibbonProps) {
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
    let width = 480;
    let height = 380;
    let time = 0;

    // Smooth interactive cursor tilt
    const tilt = { rx: 0, ry: 0, trx: 0, try: 0 };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : 480;
      height = parent ? parent.clientHeight : 380;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      if (Math.abs(nx) <= 0.85 && Math.abs(ny) <= 0.85) {
        tilt.try = nx * 0.42;
        tilt.trx = -ny * 0.34;
      } else {
        tilt.trx = 0;
        tilt.try = 0;
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const lightDir1 = normalize({ x: -0.45, y: -0.68, z: 0.58 }); // Key studio light
    const lightDir2 = normalize({ x: 0.65, y: 0.35, z: 0.67 }); // Warm champagne rim light

    // Sculptural 3D Infinity Curve (smooth figure-8 spatial loop with graceful organic depth)
    const sampleCenter = (u: number, t: number, scale: number): Vec3 => {
      const sinU = Math.sin(u);
      const cosU = Math.cos(u);
      // Fuller, rounder silk infinity loop (∞) with gentle breathing undulation
      const denom = 1 + 0.38 * sinU * sinU;
      const x = (scale * 1.12 * cosU) / denom;
      const y = (scale * 0.94 * sinU * cosU) / denom + Math.sin(u * 2 - t * 1.1) * (scale * 0.045);
      // Clear front/back Z separation so the center crossover passes cleanly over & under
      const z = scale * 0.34 * sinU + Math.cos(u * 3 + t * 0.9) * (scale * 0.06);
      return { x, y, z };
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        time += 0.015;
      }

      tilt.rx += (tilt.trx - tilt.rx) * 0.07;
      tilt.ry += (tilt.try - tilt.ry) * 0.07;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width * 0.37, height * 0.48);
      const fov = scale * 4.4;

      // Global graceful spatial sway + user tilt
      const rotX = 0.24 + Math.sin(time * 0.48) * 0.14 + tilt.rx;
      const rotY = Math.sin(time * 0.36) * 0.26 + tilt.ry;
      const rotZ = -0.14 + Math.cos(time * 0.3) * 0.05;

      const segments = 260;
      const centers: Vec3[] = [];
      const tangents: Vec3[] = [];

      for (let i = 0; i <= segments; i++) {
        const u = (i / segments) * Math.PI * 2;
        const p = sampleCenter(u, time, scale);
        centers.push(rotate3D(p, rotX, rotY, rotZ));
      }

      for (let i = 0; i <= segments; i++) {
        const prev = centers[(i - 1 + segments) % segments];
        const next = centers[(i + 1) % segments];
        tangents.push(normalize(sub(next, prev)));
      }

      const project = (v: Vec3) => {
        const perspective = fov / (fov - v.z);
        return {
          x: cx + v.x * perspective,
          y: cy + v.y * perspective,
        };
      };

      const ribbonWidth = scale * 0.105; // Silk width per strand
      const halfGap = scale * 0.038; // Crisp dark gap between the two twin strands (dải lụa kép)

      // Compute smooth continuous twisted ribbon frame for BOTH strands
      const strandEdges: Array<Array<{ inner: Vec3; outer: Vec3; normal: Vec3 }>> = [
        [],
        [],
      ];

      const refUp: Vec3 = { x: 0, y: 0, z: 1 };

      for (let i = 0; i <= segments; i++) {
        const u = (i / segments) * Math.PI * 2;
        const T = tangents[i];
        let B = cross(T, refUp);
        if (Math.hypot(B.x, B.y, B.z) < 0.08) {
          B = cross(T, { x: 0, y: 1, z: 0 });
        }
        B = normalize(B);
        const N = normalize(cross(B, T));

        // Continuous silk twist along the infinite path (integer multiple of 2*PI keeps seamless loop!)
        const twist = u * 2 + Math.sin(u * 2 - time * 1.25) * 0.42 + time * 0.55;
        const ct = Math.cos(twist);
        const st = Math.sin(twist);

        // Ribbon width axis (W) and surface normal (S)
        const W: Vec3 = {
          x: B.x * ct + N.x * st,
          y: B.y * ct + N.y * st,
          z: B.z * ct + N.z * st,
        };
        const S: Vec3 = {
          x: -B.x * st + N.x * ct,
          y: -B.y * st + N.y * ct,
          z: -B.z * st + N.z * ct,
        };

        // Subtle silk flutter thickness modulation along the wave
        const wMod = ribbonWidth * (0.86 + 0.22 * Math.sin(u * 2 - time * 1.4));
        const c = centers[i];

        // Strand 0 (+ side of twin ribbon)
        strandEdges[0].push({
          inner: {
            x: c.x + W.x * halfGap,
            y: c.y + W.y * halfGap,
            z: c.z + W.z * halfGap,
          },
          outer: {
            x: c.x + W.x * (halfGap + wMod),
            y: c.y + W.y * (halfGap + wMod),
            z: c.z + W.z * (halfGap + wMod),
          },
          normal: S,
        });

        // Strand 1 (- side of twin ribbon)
        strandEdges[1].push({
          inner: {
            x: c.x - W.x * halfGap,
            y: c.y - W.y * halfGap,
            z: c.z - W.z * halfGap,
          },
          outer: {
            x: c.x - W.x * (halfGap + wMod),
            y: c.y - W.y * (halfGap + wMod),
            z: c.z - W.z * (halfGap + wMod),
          },
          normal: S,
        });
      }

      // Build Z-sorted quad list for both strands
      const faces: QuadFace[] = [];

      for (let s = 0; s < 2; s++) {
        const edgeArr = strandEdges[s];
        for (let i = 0; i < segments; i++) {
          const a = edgeArr[i];
          const b = edgeArr[i + 1];
          const avgZ = (a.inner.z + a.outer.z + b.inner.z + b.outer.z) * 0.25;

          const avgN = normalize({
            x: (a.normal.x + b.normal.x) * 0.5,
            y: (a.normal.y + b.normal.y) * 0.5,
            z: (a.normal.z + b.normal.z) * 0.5,
          });

          // Two-sided silk shading (both front & back of satin ribbon reflect light!)
          const facing1 = Math.abs(dot(avgN, lightDir1));
          const facing2 = Math.abs(dot(avgN, lightDir2));
          const spec = Math.pow(Math.max(facing1, facing2), 5);

          // Traveling luminous silk pulse along each strand
          const uNorm = i / segments;
          const pulsePos = (time * 0.14 + (s === 0 ? 0 : 0.5)) % 1;
          const rawDist = Math.abs(uNorm - pulsePos);
          const wrapDist = Math.min(rawDist, 1 - rawDist);
          const edgeHighlight = Math.exp(-Math.pow(wrapDist / 0.085, 2));

          faces.push({
            p0: project(a.inner),
            p1: project(a.outer),
            p2: project(b.outer),
            p3: project(b.inner),
            avgZ,
            strand: s as 0 | 1,
            uNorm,
            facing: facing1 * 0.65 + facing2 * 0.35,
            spec,
            edgeHighlight,
          });
        }
      }

      // Painter's algorithm: draw farthest segments first for flawless 3D over/under crossing
      faces.sort((a, b) => a.avgZ - b.avgZ);

      // Soft ambient glow behind the crossover center
      const coreGlow = ctx.createRadialGradient(cx, cy, 0, cx, cy, scale * 1.15);
      coreGlow.addColorStop(0, "rgba(29, 109, 255, 0.28)");
      coreGlow.addColorStop(0.45, "rgba(65, 188, 255, 0.1)");
      coreGlow.addColorStop(0.75, "rgba(232, 198, 122, 0.05)");
      coreGlow.addColorStop(1, "rgba(2, 5, 16, 0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      // Render every silk quad with rich sapphire + ice-cyan + champagne-gold metallic shading
      for (let i = 0; i < faces.length; i++) {
        const f = faces[i];
        const depthFactor = Math.max(0.35, Math.min(1, (f.avgZ + scale * 0.65) / (scale * 1.3)));
        const lum = (0.34 + f.facing * 0.52) * depthFactor;

        let r: number;
        let g: number;
        let b: number;

        if (f.strand === 0) {
          // Strand 1: Signature LATIO Luminous Ice-Cyan -> Electric Cobalt Silk
          r = Math.round(16 + lum * 52 + f.spec * 135 + f.edgeHighlight * 95);
          g = Math.round(86 + lum * 124 + f.spec * 115 + f.edgeHighlight * 95);
          b = Math.round(196 + lum * 59 + f.spec * 52 + f.edgeHighlight * 45);
        } else {
          // Strand 2: Royal LATIO Cobalt Silk kissed with Luxury Champagne-Gold metallic sheen
          r = Math.round(20 + lum * 44 + f.spec * 175 + f.edgeHighlight * 155);
          g = Math.round(58 + lum * 94 + f.spec * 152 + f.edgeHighlight * 130);
          b = Math.round(168 + lum * 82 + f.spec * 72 + f.edgeHighlight * 42);
        }

        const cr = Math.min(248, r);
        const cg = Math.min(246, g);
        const cb = Math.min(255, b);

        ctx.beginPath();
        ctx.moveTo(f.p0.x, f.p0.y);
        ctx.lineTo(f.p1.x, f.p1.y);
        ctx.lineTo(f.p2.x, f.p2.y);
        ctx.lineTo(f.p3.x, f.p3.y);
        ctx.closePath();

        const satinColor = `rgb(${cr}, ${cg}, ${cb})`;
        ctx.fillStyle = satinColor;
        ctx.fill();
        // Eliminate sub-pixel canvas seam between adjacent ribbon quads for liquid-smooth satin finish
        ctx.strokeStyle = satinColor;
        ctx.lineWidth = 1.05;
        ctx.lineJoin = "round";
        ctx.stroke();

        // Fine satin rim sheen along outer silk edge for crisp luxury definition
        const rimAlpha = Math.min(
          0.9,
          0.18 + f.spec * 0.52 + f.edgeHighlight * 0.5
        ) * depthFactor;
        ctx.strokeStyle =
          f.strand === 1
            ? `rgba(246, 224, 166, ${rimAlpha.toFixed(3)})`
            : `rgba(186, 230, 253, ${rimAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.9 + f.edgeHighlight * 0.85;
        ctx.beginPath();
        ctx.moveTo(f.p1.x, f.p1.y);
        ctx.lineTo(f.p2.x, f.p2.y);
        ctx.stroke();
      }

      // Draw 2 luminous metallic diamond light beads surfing infinitely along Strand 0 & Strand 1
      for (let s = 0; s < 2; s++) {
        const pulseNorm = (time * 0.14 + (s === 0 ? 0 : 0.5)) % 1;
        const idx = Math.floor(pulseNorm * segments) % segments;
        const edge = strandEdges[s][idx];
        const midPt = project({
          x: (edge.inner.x + edge.outer.x) * 0.5,
          y: (edge.inner.y + edge.outer.y) * 0.5,
          z: (edge.inner.z + edge.outer.z) * 0.5,
        });

        const beadGlow = ctx.createRadialGradient(
          midPt.x,
          midPt.y,
          0,
          midPt.x,
          midPt.y,
          22
        );
        if (s === 1) {
          beadGlow.addColorStop(0, "rgba(255, 248, 224, 0.98)");
          beadGlow.addColorStop(0.35, "rgba(242, 213, 145, 0.55)");
          beadGlow.addColorStop(1, "rgba(242, 213, 145, 0)");
        } else {
          beadGlow.addColorStop(0, "rgba(255, 255, 255, 0.98)");
          beadGlow.addColorStop(0.35, "rgba(125, 211, 252, 0.6)");
          beadGlow.addColorStop(1, "rgba(56, 189, 248, 0)");
        }

        ctx.fillStyle = beadGlow;
        ctx.beginPath();
        ctx.arc(midPt.x, midPt.y, 22, 0, Math.PI * 2);
        ctx.fill();

        // Crisp 4-point diamond star flare on the surfing bead
        ctx.save();
        ctx.translate(midPt.x, midPt.y);
        ctx.strokeStyle =
          s === 1 ? "rgba(255, 243, 207, 0.9)" : "rgba(224, 242, 254, 0.95)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.lineTo(12, 0);
        ctx.moveTo(0, -12);
        ctx.lineTo(0, 12);
        ctx.stroke();
        ctx.restore();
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
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Biểu tượng dải lụa kép LATIO lượn vòng vô hạn"
      className={`h-full w-full ${className}`}
    />
  );
}
