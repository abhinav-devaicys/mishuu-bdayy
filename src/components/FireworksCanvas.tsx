import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';

interface FireworksCanvasProps {
  active: boolean;
}

interface ColorSet {
  primary: string;
  secondary: string;
  core: string;
}

const COLOR_SETS: ColorSet[] = [
  { primary: '#FF8FB1', secondary: '#F4B8CC', core: '#FFF6FA' },
  { primary: '#F6D68B', secondary: '#FFB870', core: '#FFFDF2' },
  { primary: '#C8B8F4', secondary: '#9BB7FF', core: '#F7F5FF' },
  { primary: '#FF9E8A', secondary: '#F4B8CC', core: '#FFF5F0' },
  { primary: '#9CE8D8', secondary: '#F6D68B', core: '#F6FFFC' },
  { primary: '#E879A9', secondary: '#C8B8F4', core: '#FFF2F8' },
];

type BurstStyle = 'chrysanthemum' | 'pistil' | 'willow' | 'glitter';

interface Spark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  drag: number;
  gravity: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  coreColor: string;
  twinkle: boolean;
  twinklePhase: number;
}

interface Shell {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  targetY: number;
  colorSet: ColorSet;
  style: BurstStyle;
  wobblePhase: number;
}

interface SkyFlash {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  color: string;
}

export function FireworksCanvas({ active }: FireworksCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!active || prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let isMobile = true;

    const sparks: Spark[] = [];
    const shells: Shell[] = [];
    const flashes: SkyFlash[] = [];
    const MAX_SPARKS = 210;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      isMobile = width < 640;
      // Keep DPR <= 1.25 on phones to prevent pixel-fill bottleneck while staying crisp
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const pickColorSet = () =>
      COLOR_SETS[Math.floor(Math.random() * COLOR_SETS.length)];

    const createSpark = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      color: string,
      coreColor: string,
      opts?: Partial<Spark>,
    ) => {
      if (sparks.length >= MAX_SPARKS) {
        sparks.shift();
      }
      sparks.push({
        x,
        y,
        px: x,
        py: y,
        vx,
        vy,
        drag: opts?.drag ?? 0.962,
        gravity: opts?.gravity ?? 0.038,
        alpha: opts?.alpha ?? 1,
        decay: opts?.decay ?? 0.015 + Math.random() * 0.008,
        size: opts?.size ?? 1.7 + Math.random() * 1.0,
        color,
        coreColor,
        twinkle: opts?.twinkle ?? Math.random() > 0.5,
        twinklePhase: Math.random() * Math.PI * 2,
      });
    };

    const detonate = (
      cx: number,
      cy: number,
      colorSet: ColorSet,
      style: BurstStyle,
    ) => {
      flashes.push({
        x: cx,
        y: cy,
        radius: style === 'willow' ? 92 : 76,
        alpha: 0.28,
        color: colorSet.primary,
      });

      const tiltX = (Math.random() - 0.5) * 0.6;
      const tiltY = (Math.random() - 0.5) * 0.6;
      const scaleFactor = isMobile ? 0.55 : 0.78;

      const spawn3DSphere = (
        count: number,
        minSpeed: number,
        maxSpeed: number,
        colorChoice: (i: number) => string,
        opts?: Partial<Spark>,
      ) => {
        const finalCount = Math.max(10, Math.round(count * scaleFactor));
        for (let i = 0; i < finalCount; i++) {
          const u = Math.random() * 2 - 1;
          const theta = Math.random() * Math.PI * 2;
          const r = Math.sqrt(1 - u * u);
          const sx = r * Math.cos(theta);
          const sy = u;
          const sz = r * Math.sin(theta);

          const px = sx * Math.cos(tiltY) - sz * Math.sin(tiltY);
          const py = sy * Math.cos(tiltX) - sz * Math.sin(tiltX);
          const depthScale = 0.78 + (sz + 1) * 0.16;

          const speed =
            (minSpeed + Math.random() * (maxSpeed - minSpeed)) * depthScale;

          createSpark(
            cx,
            cy,
            px * speed,
            py * speed,
            colorChoice(i),
            colorSet.core,
            opts,
          );
        }
      };

      if (style === 'chrysanthemum') {
        const altSet = pickColorSet();
        spawn3DSphere(
          48,
          2.0,
          4.2,
          (i) => (i % 3 === 0 ? altSet.primary : i % 2 === 0 ? colorSet.secondary : colorSet.primary),
          {
            drag: 0.962,
            gravity: 0.034,
            decay: 0.013 + Math.random() * 0.006,
            size: 1.9,
            twinkle: true,
          },
        );
      } else if (style === 'pistil') {
        const innerSet = pickColorSet();
        spawn3DSphere(
          42,
          2.6,
          4.4,
          (i) => (i % 2 === 0 ? colorSet.primary : colorSet.secondary),
          {
            drag: 0.96,
            gravity: 0.036,
            decay: 0.014,
            size: 1.8,
          },
        );
        spawn3DSphere(18, 1.0, 2.1, () => innerSet.primary, {
          drag: 0.955,
          gravity: 0.03,
          decay: 0.016,
          size: 1.5,
          twinkle: true,
        });
      } else if (style === 'willow') {
        spawn3DSphere(
          38,
          1.6,
          3.5,
          (i) => (i % 4 === 0 ? colorSet.primary : '#F6D68B'),
          {
            drag: 0.956,
            gravity: 0.05,
            decay: 0.011 + Math.random() * 0.005,
            size: 1.7,
            twinkle: true,
          },
        );
      } else {
        spawn3DSphere(
          40,
          2.0,
          4.0,
          () => pickColorSet().primary,
          {
            drag: 0.96,
            gravity: 0.033,
            decay: 0.014,
            size: 1.75,
            twinkle: true,
          },
        );
      }
    };

    const launchShell = () => {
      const styles: BurstStyle[] = ['chrysanthemum', 'pistil', 'willow', 'glitter'];
      const zoneRoll = Math.random();
      let x: number;
      let targetY: number;

      if (zoneRoll < 0.5) {
        x = width * (0.14 + Math.random() * 0.72);
        targetY = height * (0.1 + Math.random() * 0.24);
      } else if (zoneRoll < 0.85) {
        const isLeft = Math.random() > 0.5;
        x = isLeft
          ? width * (0.09 + Math.random() * 0.18)
          : width * (0.73 + Math.random() * 0.18);
        targetY = height * (0.48 + Math.random() * 0.26);
      } else {
        x = width * (0.28 + Math.random() * 0.44);
        targetY = height * (0.54 + Math.random() * 0.16);
      }

      const startY = Math.max(height * 0.9, targetY + 130);
      const distance = Math.max(startY - targetY, 130);
      const vy = -Math.sqrt(2 * 0.08 * distance) * (0.95 + Math.random() * 0.1);

      shells.push({
        x,
        y: startY,
        px: x,
        py: startY,
        vx: (Math.random() - 0.5) * 0.85,
        vy,
        targetY,
        colorSet: pickColorSet(),
        style: styles[Math.floor(Math.random() * styles.length)],
        wobblePhase: Math.random() * Math.PI * 2,
      });
    };

    const timers: number[] = [];
    timers.push(
      window.setTimeout(
        () => detonate(width * 0.24, height * 0.19, COLOR_SETS[0], 'pistil'),
        120,
      ),
    );
    timers.push(
      window.setTimeout(
        () => detonate(width * 0.76, height * 0.17, COLOR_SETS[1], 'chrysanthemum'),
        420,
      ),
    );
    timers.push(
      window.setTimeout(
        () => detonate(width * 0.18, height * 0.6, COLOR_SETS[2], 'glitter'),
        740,
      ),
    );
    timers.push(
      window.setTimeout(
        () => detonate(width * 0.82, height * 0.58, COLOR_SETS[3], 'chrysanthemum'),
        960,
      ),
    );

    let lastLaunch = performance.now();
    let lastFrameTime = performance.now();
    let nextInterval = 950;

    const loop = (now: number) => {
      // Normalize physics slightly by dt (capped) for steady speed on 60Hz/120Hz phones
      const rawDt = now - lastFrameTime;
      lastFrameTime = now;
      const dt = Math.min(2.0, Math.max(0.5, rawDt / 16.67));

      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      if (now - lastLaunch > nextInterval && shells.length < 4) {
        launchShell();
        lastLaunch = now;
        nextInterval = 900 + Math.random() * 650;
      }

      // Draw lightweight sky flashes (simple solid alpha circle, no radial-gradient allocation per frame)
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.alpha *= Math.pow(0.86, dt);
        if (f.alpha < 0.015) {
          flashes.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 0.65, 0, Math.PI * 2);
        ctx.fillStyle = f.color;
        ctx.globalAlpha = f.alpha * 0.25;
        ctx.fill();
      }

      // Update & draw rising shells
      ctx.lineCap = 'round';
      for (let i = shells.length - 1; i >= 0; i--) {
        const s = shells[i];
        s.px = s.x;
        s.py = s.y;
        s.wobblePhase += 0.22 * dt;
        s.x += (s.vx + Math.sin(s.wobblePhase) * 0.24) * dt;
        s.y += s.vy * dt;
        s.vy += 0.08 * dt;

        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.strokeStyle = '#F6D68B';
        ctx.lineWidth = 2.0;
        ctx.globalAlpha = 0.72;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.0, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFDF2';
        ctx.globalAlpha = 0.95;
        ctx.fill();

        if (s.y <= s.targetY || s.vy >= -0.35) {
          detonate(s.x, s.y, s.colorSet, s.style);
          shells.splice(i, 1);
        }
      }

      // Update & draw sparks with single-segment fast vector trails
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.px = p.x;
        p.py = p.y;

        const dragFactor = Math.pow(p.drag, dt);
        p.vx *= dragFactor;
        p.vy = p.vy * dragFactor + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.alpha -= p.decay * dt;
        p.twinklePhase += 0.35 * dt;

        if (p.alpha <= 0.025) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker =
          p.twinkle && p.alpha < 0.65
            ? 0.55 + 0.45 * Math.sin(p.twinklePhase)
            : 1;
        const effectiveAlpha = Math.max(0, Math.min(1, p.alpha * flicker));

        // Tail streak from previous position to current position
        ctx.beginPath();
        ctx.moveTo(p.px - p.vx * 1.4, p.py - p.vy * 1.4);
        ctx.lineTo(p.x, p.y);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;
        ctx.globalAlpha = effectiveAlpha * 0.78;
        ctx.stroke();

        // Luminous tip
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.85, 0, Math.PI * 2);
        ctx.fillStyle = p.alpha > 0.58 ? p.coreColor : p.color;
        ctx.globalAlpha = effectiveAlpha;
        ctx.fill();
      }

      ctx.restore();
      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [active, prefersReducedMotion]);

  if (!active || prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
    />
  );
}
