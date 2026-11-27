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
  // Rose Berry & Blush Pink
  { primary: '#FF8FB1', secondary: '#F4B8CC', core: '#FFF6FA' },
  // Champagne Gold & Warm Amber
  { primary: '#F6D68B', secondary: '#FFB870', core: '#FFFDF2' },
  // Dream Lavender & Periwinkle
  { primary: '#C8B8F4', secondary: '#9BB7FF', core: '#F7F5FF' },
  // Romantic Coral Peach & Rose
  { primary: '#FF9E8A', secondary: '#F4B8CC', core: '#FFF5F0' },
  // Soft Mint & Champagne Starlight
  { primary: '#9CE8D8', secondary: '#F6D68B', core: '#F6FFFC' },
  // Magenta Rose & Lavender Jewel
  { primary: '#E879A9', secondary: '#C8B8F4', core: '#FFF2F8' },
];

type BurstStyle = 'chrysanthemum' | 'pistil' | 'willow' | 'glitter';

interface Spark {
  x: number;
  y: number;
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
  history: Array<{ x: number; y: number }>;
  maxHistory: number;
  canSubSpark: boolean;
}

interface Shell {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  colorSet: ColorSet;
  style: BurstStyle;
  wobblePhase: number;
  trail: Array<{ x: number; y: number }>;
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
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;

    const sparks: Spark[] = [];
    const shells: Shell[] = [];
    const flashes: SkyFlash[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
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
      sparks.push({
        x,
        y,
        vx,
        vy,
        drag: opts?.drag ?? 0.968,
        gravity: opts?.gravity ?? 0.036,
        alpha: opts?.alpha ?? 1,
        decay: opts?.decay ?? 0.011 + Math.random() * 0.007,
        size: opts?.size ?? 1.5 + Math.random() * 1.1,
        color,
        coreColor,
        twinkle: opts?.twinkle ?? Math.random() > 0.45,
        twinklePhase: Math.random() * Math.PI * 2,
        history: [{ x, y }],
        maxHistory: opts?.maxHistory ?? 7,
        canSubSpark: opts?.canSubSpark ?? false,
      });
    };

    const detonate = (
      cx: number,
      cy: number,
      colorSet: ColorSet,
      style: BurstStyle,
    ) => {
      // Soft atmospheric burst bloom
      flashes.push({
        x: cx,
        y: cy,
        radius: style === 'willow' ? 115 : 95,
        alpha: 0.34,
        color: colorSet.primary,
      });

      const tiltX = (Math.random() - 0.5) * 0.7;
      const tiltY = (Math.random() - 0.5) * 0.7;

      const spawn3DSphere = (
        count: number,
        minSpeed: number,
        maxSpeed: number,
        colorChoice: (i: number) => string,
        opts?: Partial<Spark>,
      ) => {
        for (let i = 0; i < count; i++) {
          // Uniform 3D sphere distribution
          const u = Math.random() * 2 - 1;
          const theta = Math.random() * Math.PI * 2;
          const r = Math.sqrt(1 - u * u);
          const sx = r * Math.cos(theta);
          const sy = u;
          const sz = r * Math.sin(theta);

          // Slight 3D perspective compression
          const px = sx * Math.cos(tiltY) - sz * Math.sin(tiltY);
          const py = sy * Math.cos(tiltX) - sz * Math.sin(tiltX);
          const depthScale = 0.76 + (sz + 1) * 0.18;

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
          64,
          2.0,
          4.4,
          (i) => (i % 3 === 0 ? altSet.primary : i % 2 === 0 ? colorSet.secondary : colorSet.primary),
          {
            drag: 0.966,
            gravity: 0.032,
            decay: 0.01 + Math.random() * 0.005,
            maxHistory: 9,
            size: 1.8,
            twinkle: true,
          },
        );
        // Bright center glitter dust
        spawn3DSphere(20, 0.5, 1.8, () => '#FFFDF2', {
          drag: 0.95,
          gravity: 0.022,
          decay: 0.017,
          maxHistory: 3,
          size: 1.2,
          twinkle: true,
        });
      } else if (style === 'pistil') {
        const innerSet = pickColorSet();
        // Outer multi-color shell
        spawn3DSphere(
          54,
          2.8,
          4.6,
          (i) => (i % 2 === 0 ? colorSet.primary : colorSet.secondary),
          {
            drag: 0.965,
            gravity: 0.034,
            decay: 0.011,
            maxHistory: 8,
            size: 1.7,
          },
        );
        // Inner contrasting pistil core
        spawn3DSphere(28, 1.1, 2.2, () => innerSet.primary, {
          drag: 0.96,
          gravity: 0.028,
          decay: 0.013,
          maxHistory: 5,
          size: 1.5,
          twinkle: true,
        });
      } else if (style === 'willow') {
        // Drooping champagne-gold & blush willow trails
        spawn3DSphere(
          50,
          1.6,
          3.7,
          (i) => (i % 4 === 0 ? colorSet.primary : '#F6D68B'),
          {
            drag: 0.958,
            gravity: 0.048,
            decay: 0.0075 + Math.random() * 0.004,
            maxHistory: 12,
            size: 1.6,
            twinkle: true,
          },
        );
      } else {
        // Multi-hue crackling glitter bloom
        spawn3DSphere(
          48,
          2.0,
          4.2,
          () => pickColorSet().primary,
          {
            drag: 0.963,
            gravity: 0.031,
            decay: 0.012,
            maxHistory: 6,
            size: 1.65,
            twinkle: true,
            canSubSpark: true,
          },
        );
      }
    };

    const launchShell = (customX?: number, customTargetY?: number) => {
      const styles: BurstStyle[] = ['chrysanthemum', 'pistil', 'willow', 'glitter'];

      // Alternate between upper sky bursts and lower-side bursts framing the Happy Birthday text
      const zoneRoll = Math.random();
      let x: number;
      let targetY: number;

      if (customX !== undefined && customTargetY !== undefined) {
        x = customX;
        targetY = customTargetY;
      } else if (zoneRoll < 0.48) {
        // Upper sky
        x = width * (0.14 + Math.random() * 0.72);
        targetY = height * (0.1 + Math.random() * 0.24);
      } else if (zoneRoll < 0.84) {
        // Left & right sides next to the Happy Birthday text and kitty
        const isLeft = Math.random() > 0.5;
        x = isLeft
          ? width * (0.09 + Math.random() * 0.18)
          : width * (0.73 + Math.random() * 0.18);
        targetY = height * (0.48 + Math.random() * 0.28);
      } else {
        // Soft celebration bloom across the Happy Birthday text zone
        x = width * (0.28 + Math.random() * 0.44);
        targetY = height * (0.54 + Math.random() * 0.18);
      }

      const startY = Math.max(height * 0.92, targetY + 130);
      const distance = Math.max(startY - targetY, 130);
      // Calibrate launch velocity so it peaks near targetY naturally
      const vy = -Math.sqrt(2 * 0.075 * distance) * (0.95 + Math.random() * 0.1);

      shells.push({
        x,
        y: startY,
        vx: (Math.random() - 0.5) * 0.9,
        vy,
        targetY,
        colorSet: pickColorSet(),
        style: styles[Math.floor(Math.random() * styles.length)],
        wobblePhase: Math.random() * Math.PI * 2,
        trail: [],
      });
    };

    // Grand opening salvo: upper sky + synchronized bursts flanking the Happy Birthday text reveal
    const timers: number[] = [];
    timers.push(
      window.setTimeout(
        () => detonate(width * 0.22, height * 0.19, COLOR_SETS[0], 'pistil'),
        150,
      ),
    );
    timers.push(
      window.setTimeout(
        () => detonate(width * 0.78, height * 0.16, COLOR_SETS[1], 'chrysanthemum'),
        440,
      ),
    );
    timers.push(
      window.setTimeout(
        () => detonate(width * 0.16, height * 0.62, COLOR_SETS[2], 'glitter'),
        720,
      ),
    );
    timers.push(
      window.setTimeout(
        () => detonate(width * 0.84, height * 0.60, COLOR_SETS[3], 'chrysanthemum'),
        880,
      ),
    );
    timers.push(
      window.setTimeout(
        () => detonate(width * 0.5, height * 0.66, COLOR_SETS[1], 'willow'),
        1120,
      ),
    );

    let lastLaunch = performance.now();
    let nextInterval = 850;

    const loop = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Launch shells organically across upper sky & text side zones
      if (now - lastLaunch > nextInterval) {
        launchShell();
        if (Math.random() > 0.45) {
          timers.push(window.setTimeout(() => launchShell(), 220));
        }
        lastLaunch = now;
        nextInterval = 850 + Math.random() * 650;
      }

      // Draw atmospheric sky flashes
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.alpha *= 0.88;
        if (f.alpha < 0.015) {
          flashes.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
        grad.addColorStop(0, `${f.color}55`);
        grad.addColorStop(0.45, `${f.color}22`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = f.alpha * 2.2;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & draw rising shells
      for (let i = shells.length - 1; i >= 0; i--) {
        const s = shells[i];
        s.wobblePhase += 0.22;
        s.trail.push({ x: s.x, y: s.y });
        if (s.trail.length > 7) s.trail.shift();

        s.x += s.vx + Math.sin(s.wobblePhase) * 0.25;
        s.y += s.vy;
        s.vy += 0.075;

        // Occasional tiny rising ember spark
        if (Math.random() > 0.55) {
          createSpark(
            s.x + (Math.random() - 0.5) * 2,
            s.y + 3,
            (Math.random() - 0.5) * 0.4,
            0.4 + Math.random() * 0.5,
            '#F6D68B',
            '#FFFDF2',
            {
              drag: 0.92,
              gravity: 0.02,
              decay: 0.05,
              size: 0.9,
              maxHistory: 2,
              twinkle: false,
            },
          );
        }

        // Draw golden rising tail
        if (s.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(s.trail[0].x, s.trail[0].y);
          for (let t = 1; t < s.trail.length; t++) {
            ctx.lineTo(s.trail[t].x, s.trail[t].y);
          }
          ctx.strokeStyle = '#F6D68B';
          ctx.lineWidth = 1.6;
          ctx.globalAlpha = 0.65;
          ctx.stroke();
        }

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

      // Update & draw sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.history.push({ x: p.x, y: p.y });
        if (p.history.length > p.maxHistory) p.history.shift();

        p.vx *= p.drag;
        p.vy = p.vy * p.drag + p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.twinklePhase += 0.35;

        // Optional realistic secondary micro-glitter pop near tail fade
        if (p.canSubSpark && p.alpha < 0.45 && p.alpha > 0.38 && Math.random() > 0.65) {
          p.canSubSpark = false;
          for (let k = 0; k < 3; k++) {
            const ang = Math.random() * Math.PI * 2;
            const spd = 0.5 + Math.random() * 0.9;
            createSpark(
              p.x,
              p.y,
              Math.cos(ang) * spd,
              Math.sin(ang) * spd,
              '#FFFDF2',
              '#FFFDF2',
              {
                drag: 0.92,
                gravity: 0.025,
                decay: 0.032,
                size: 1.0,
                maxHistory: 2,
                twinkle: true,
              },
            );
          }
        }

        if (p.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const flicker =
          p.twinkle && p.alpha < 0.65
            ? 0.55 + 0.45 * Math.sin(p.twinklePhase)
            : 1;
        const effectiveAlpha = Math.max(0, Math.min(1, p.alpha * flicker));

        // Tapered glowing trail
        if (p.history.length > 1) {
          for (let t = 1; t < p.history.length; t++) {
            const ratio = t / p.history.length;
            ctx.beginPath();
            ctx.moveTo(p.history[t - 1].x, p.history[t - 1].y);
            ctx.lineTo(p.history[t].x, p.history[t].y);
            ctx.strokeStyle = p.color;
            ctx.lineWidth = Math.max(0.5, p.size * ratio * 1.15);
            ctx.lineCap = 'round';
            ctx.globalAlpha = effectiveAlpha * ratio * 0.72;
            ctx.stroke();
          }
        }

        // Soft outer spark halo
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 1.9, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = effectiveAlpha * 0.25;
        ctx.fill();

        // Hot luminous spark tip
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.85, 0, Math.PI * 2);
        ctx.fillStyle = p.alpha > 0.55 ? p.coreColor : p.color;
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
