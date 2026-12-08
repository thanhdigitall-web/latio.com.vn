"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

/**
 * Sàn lưới phối cảnh 3D chạy vô tận về phía người xem:
 * gợi chiều sâu không gian và dòng thời gian không ngừng.
 */
export function ChronoFloor({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`chrono-floor pointer-events-none absolute inset-x-0 bottom-0 h-[46%] overflow-hidden ${className}`}
    >
      <div className="chrono-floor-plane" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2D591]/60 to-transparent" />
    </div>
  );
}

/**
 * Vành đồng hồ 60 vạch, 12 vạch chính - biểu tượng thời gian.
 */
function ChronoBezel() {
  const ticks = Array.from({ length: 60 }, (_, i) => i);
  return (
    <svg
      viewBox="0 0 480 480"
      fill="none"
      aria-hidden="true"
      className="chrono-bezel pointer-events-none absolute inset-0 h-full w-full"
    >
      <circle cx="240" cy="240" r="226" stroke="rgba(242,213,145,0.18)" />
      {ticks.map((i) => {
        const major = i % 5 === 0;
        const a = (i / 60) * Math.PI * 2;
        const r1 = 226;
        const r2 = major ? 208 : 218;
        return (
          <line
            key={i}
            x1={240 + Math.sin(a) * r1}
            y1={240 - Math.cos(a) * r1}
            x2={240 + Math.sin(a) * r2}
            y2={240 - Math.cos(a) * r2}
            stroke={major ? "rgba(255,236,190,0.75)" : "rgba(186,230,253,0.28)"}
            strokeWidth={major ? 1.6 : 1}
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

/**
 * Dải sáng vô cực (∞) - biểu tượng vĩnh cửu, có hạt sáng chạy không dứt.
 */
function InfinityTrail() {
  const d =
    "M240 240 C 300 160, 420 160, 420 240 C 420 320, 300 320, 240 240 C 180 160, 60 160, 60 240 C 60 320, 180 320, 240 240 Z";
  return (
    <svg
      viewBox="0 0 480 480"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id="infGold" x1="60" y1="240" x2="420" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="50%" stopColor="#FFF4D6" />
          <stop offset="100%" stopColor="#E8C67A" />
        </linearGradient>
      </defs>
      <path d={d} stroke="rgba(242,213,145,0.14)" strokeWidth="1" />
      <path d={d} stroke="url(#infGold)" strokeWidth="2" strokeLinecap="round" className="chrono-infinity" pathLength={100} />
    </svg>
  );
}

/**
 * Con quay hồi chuyển 3D: 3 vành xoay trên 3 trục khác nhau,
 * cả khối nghiêng theo con trỏ chuột để tạo chiều sâu.
 */
export function ChronoGyroscope({
  children,
  emblem,
}: {
  children?: React.ReactNode;
  emblem: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 18 });
  const sy = useSpring(my, { stiffness: 70, damping: 18 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [14, -14]);

  const onMove = (e: React.PointerEvent) => {
    if (!ref.current) return;
    const k = reduce ? 0.5 : 1; // giảm chuyển động: nghiêng nhẹ hơn
    const r = ref.current.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * k);
    my.set(((e.clientY - r.top) / r.height - 0.5) * k);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative flex h-[380px] w-full max-w-[600px] items-center justify-center [perspective:1200px] sm:h-[520px]"
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative flex h-full w-full items-center justify-center"
      >
        {/* Quầng sáng sâu phía sau */}
        <div
          aria-hidden="true"
          style={{ transform: "translateZ(-140px)" }}
          className="pointer-events-none absolute h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(29,109,255,0.45)_0%,rgba(232,198,122,0.16)_46%,transparent_72%)] blur-2xl"
        />

        {/* Vành đồng hồ - thời gian */}
        <div
          style={{ transform: "translateZ(-60px)" }}
          className="pointer-events-none absolute h-[350px] w-[350px] sm:h-[480px] sm:w-[480px]"
        >
          <ChronoBezel />
        </div>

        {/* Dải vô cực - vĩnh cửu */}
        <div
          style={{ transform: "translateZ(-20px) rotateX(58deg)" }}
          className="pointer-events-none absolute h-[330px] w-[330px] sm:h-[460px] sm:w-[460px]"
        >
          <InfinityTrail />
        </div>

        {/* 3 vành con quay hồi chuyển */}
        <div aria-hidden="true" className="pointer-events-none absolute h-[260px] w-[260px] [transform-style:preserve-3d] sm:h-[340px] sm:w-[340px]">
          <div className="gyro-ring gyro-ring-a" />
          <div className="gyro-ring gyro-ring-b" />
          <div className="gyro-ring gyro-ring-c" />
        </div>

        {/* Biểu tượng trung tâm nổi lên phía trước */}
        <div style={{ transform: "translateZ(70px)" }} className="relative z-10 flex flex-col items-center">
          {emblem}
          <p className="mt-4 font-mono text-xs font-semibold uppercase tracking-[0.32em] text-[#F2D591]/85">
            Est. 2020 · ∞
          </p>
        </div>

        {/* Các vệ tinh nổi ở tầng trước */}
        <div style={{ transform: "translateZ(110px)" }} className="absolute inset-0">
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/**
 * Thẻ nghiêng 3D theo chuột, dùng cho thẻ dự án.
 */
export function Tilt3D({
  children,
  className = "",
  max = 7,
}: {
  children: React.ReactNode;
  className?: string;
  max?: number;
}) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 160, damping: 20 });
  const sy = useSpring(my, { stiffness: 160, damping: 20 });
  const rotateY = useTransform(sx, [-0.5, 0.5], [-max, max]);
  const rotateX = useTransform(sy, [-0.5, 0.5], [max, -max]);

  return (
    <div className={`[perspective:1100px] ${className}`}>
      <motion.div
        onPointerMove={(e) => {
          const k = reduce ? 0.5 : 1;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(((e.clientX - r.left) / r.width - 0.5) * k);
          my.set(((e.clientY - r.top) / r.height - 0.5) * k);
        }}
        onPointerLeave={() => {
          mx.set(0);
          my.set(0);
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}
