"use client";

import { useEffect, useRef } from "react";

/**
 * 送信が完了したときに、紙吹雪を一度だけ舞わせる。
 * 色は会社の色（紺・水色・白）に絞り、約3秒で消える。操作のじゃまはしない。
 * 「視差効果を減らす」設定の方には出さない。
 */
export function Confetti() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    const colors = ["#00c2cb", "#1f5a96", "#0e2a47", "#bfeef0", "#ffffff"];
    const count = w < 640 ? 120 : 180;
    // 画面の左右の下から、中央に向けて吹き上げる
    const parts = Array.from({ length: count }, (_, i) => {
      const left = i % 2 === 0;
      const angle = (left ? -60 : -120) + (Math.random() - 0.5) * 50;
      const speed = (h * 0.016 + Math.random() * h * 0.014) * (w < 640 ? 0.85 : 1);
      return {
        x: left ? -10 : w + 10,
        y: h * 0.82,
        vx: Math.cos((angle * Math.PI) / 180) * speed,
        vy: Math.sin((angle * Math.PI) / 180) * speed,
        size: 7 + Math.random() * 7,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        color: colors[i % colors.length],
        tilt: Math.random() * Math.PI,
      };
    });
    const start = performance.now();
    const life = 3200;
    let raf = 0;
    let last = start;
    const draw = (now: number) => {
      const dt = Math.min(32, now - last) / 16.67;
      last = now;
      const t = now - start;
      ctx.clearRect(0, 0, w, h);
      ctx.globalAlpha = t > life - 700 ? Math.max(0, (life - t) / 700) : 1;
      for (const p of parts) {
        p.vy += 0.32 * dt;
        p.vx *= 0.992;
        p.vy *= 0.992;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.tilt += 0.12 * dt;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, (-p.size / 2) * Math.cos(p.tilt), p.size, p.size * 0.6 * Math.cos(p.tilt) + 1);
        ctx.restore();
      }
      if (t < life) raf = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, w, h);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 h-full w-full" />;
}
