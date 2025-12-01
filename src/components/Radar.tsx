// Radar.tsx
import React, { useRef, useEffect } from "react";
import { icon } from "../helpers/assetExport";

/**
 * Final Radar.tsx
 * - Canvas-based semicircle (or full circle if FULL_CIRCLE true)
 * - Subtle gradual beam gradient
 * - Beam length matches outermost ring
 * - Logo drawn last (always visible)
 * - Dots flash when beam passes (smooth eased pulse)
 * - CPU-friendly: capped DPR, precomputed geometry on resize, frame-throttle
 */

const FULL_CIRCLE = false; // false => semicircle (-90..90). true => full circle (-180..180)
const SWEEP_SEC = 3.6; // seconds per sweep (start->end)
const RING_COUNT = 4;
const FADE_ALPHA = 0.045; // smaller -> longer trails
const TARGET_FPS = 120; // throttle drawing to ~45fps for low CPU (set lower if needed)

type DotDef = {
  angleDeg: number; // 0 = up; positive to right
  radiusFrac: number; // fraction of outer radius
  baseSize: number;
  lastFlashAt: number;
};

const Radar: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // cached / precomputed geometry for frames
  const geomRef = useRef({
    width: 0,
    height: 0,
    cx: 0,
    cy: 0,
    outerMost: 0,
    ringRadii: [] as number[],
    dots: [] as DotDef[],
  });

  useEffect(() => {
    const img = new Image();
    imgRef.current = img;
    img.src = icon as string;
    img.crossOrigin = "anonymous";
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    // cap DPR for performance but still look crisp
    const getDpr = () => Math.min(window.devicePixelRatio || 1, 2);

    // initial dots (angles and ring positions) — tweak these to place dots where you want
    const initialDots: DotDef[] = [
      { angleDeg: -62, radiusFrac: 0.78, baseSize: 7, lastFlashAt: 0 },
      { angleDeg: -14, radiusFrac: 0.94, baseSize: 6, lastFlashAt: 0 },
      { angleDeg: 38, radiusFrac: 0.56, baseSize: 5, lastFlashAt: 0 },
    ];

    // resize handler: recompute geometry in CSS pixels, convert dots -> positions
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = getDpr();
      const cssW = rect.width;
      const cssH = rect.width * 0.5; // keep semicircle aspect
      canvas.width = Math.max(1, Math.round(cssW * dpr));
      canvas.height = Math.max(1, Math.round(cssH * dpr));
      canvas.style.width = `${cssW}px`;
      canvas.style.height = `${cssH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); // work in CSS pixels
      // compute geometry
      const cx = cssW / 2;
      const cy = cssH; // bottom center
      const outerMost = Math.min(cssW, cssH * 2) * 0.46; // fits nicely
      // ring radii (fractions of outerMost) — match visual layout; beam uses outerMost exactly
      const ringFractions = [1.0, 0.78, 0.56, 0.34];
      const ringRadii = ringFractions.map((f) => outerMost * f);
      // assign geometry
      geomRef.current.width = cssW;
      geomRef.current.height = cssH;
      geomRef.current.cx = cx;
      geomRef.current.cy = cy;
      geomRef.current.outerMost = outerMost;
      geomRef.current.ringRadii = ringRadii;
      // reinitialize dots (we keep their angles but compute sizes scaled)
      geomRef.current.dots = initialDots.map((d) => ({ ...d, lastFlashAt: 0 }));
      // clear canvas (keep transparent)
      ctx.clearRect(0, 0, cssW, cssH);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // helpers
    const degToRad = (d: number) => (d * Math.PI) / 180;
    const nowMs = () => performance.now();

    // smooth easing function for dot flash (fade out)
    const pulseEase = (t: number) =>
      1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 2.4);

    // frame throttling
    const frameInterval = 1000 / TARGET_FPS;
    let lastFrameTime = 0;

    // sweep parameters
    const startAngle = FULL_CIRCLE ? -180 : -90;
    const endAngle = FULL_CIRCLE ? 180 : 90;
    const sweepRange = endAngle - startAngle;
    const sweepDuration = SWEEP_SEC;
    let sweepStartTime = performance.now();

    function drawRings() {
      const { cx, cy, ringRadii } = geomRef.current;
      ctx.save();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ringRadii.forEach((r) => {
        ctx.beginPath();
        ctx.arc(cx, cy, r, Math.PI, 0, false);
        ctx.stroke();
      });
      ctx.restore();
    }

    function frame(t: number) {
      const elapsed = (t - sweepStartTime) / 1000;
      const loop = (elapsed / sweepDuration) % 1;
      const beamAngleDeg = startAngle + loop * sweepRange;
      const beamAngleRad = degToRad(beamAngleDeg);

      // throttle frames for low CPU
      if (t - lastFrameTime < frameInterval) {
        rafRef.current = requestAnimationFrame(frame);
        return;
      }
      lastFrameTime = t;

      const {
        width: cssW,
        height: cssH,
        cx,
        cy,
        outerMost,
        ringRadii,
      } = geomRef.current;
      const r = outerMost; // beam length equals outerMost (matching outer ring)
      // FADE: destination-out (preserves transparency) with small alpha to create subtle trail
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = `rgba(0,0,0,${FADE_ALPHA})`;
      ctx.fillRect(0, 0, cssW, cssH);
      ctx.restore();

      // draw beam (subtle gradual gradient)
      ctx.save();
      ctx.translate(cx, cy);

      // tip coordinates
      const tipX = Math.sin(beamAngleRad) * r;
      const tipY = -Math.cos(beamAngleRad) * r;

      // create gradual, smooth linear gradient
      const grad = ctx.createLinearGradient(0, 0, tipX, tipY);
      grad.addColorStop(0.0, "rgba(255,60,60,0.00)");
      grad.addColorStop(0.1, "rgba(255,60,60,0.02)");
      grad.addColorStop(0.25, "rgba(255,50,50,0.04)");
      grad.addColorStop(0.45, "rgba(255,40,40,0.08)");
      grad.addColorStop(0.6, "rgba(255,30,30,0.14)");
      grad.addColorStop(0.75, "rgba(255,30,30,0.22)");
      grad.addColorStop(0.85, "rgba(255,30,30,0.28)");
      grad.addColorStop(1.0, "rgba(255,40,40,0.10)");

      // beam widths (subtle)
      const beamW = Math.max(3, (r / 420) * 8); // slimmer scanner for subtle look

      // soft glow stroke
      ctx.rotate(beamAngleRad);
      ctx.globalCompositeOperation = "lighter"; // additive for subtle glow
      ctx.beginPath();
      ctx.lineWidth = beamW * 1.15;
      ctx.lineCap = "round";
      ctx.strokeStyle = grad;
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();

      // core line with lower opacity
      ctx.beginPath();
      ctx.lineWidth = Math.max(1.2, beamW * 0.38);
      ctx.strokeStyle = "rgba(255,40,40,0.24)";
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();

      // tip: small soft glow + tiny white core
      ctx.beginPath();
      const tipRadius = Math.max(3, (r / 420) * 8);
      ctx.fillStyle = "rgba(255,80,80,0.55)";
      ctx.shadowColor = "rgba(255,40,40,0.36)";
      ctx.shadowBlur = 12;
      ctx.arc(0, -r, tipRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(255,255,255,0.75)";
      ctx.beginPath();
      ctx.arc(0, -r, Math.max(1.2, tipRadius * 0.28), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // draw rings on top (so they remain crisp)
      drawRings();

      // dots: compute and draw; flash when beam near dot angle
      const dots = geomRef.current.dots;
      const timeNow = nowMs();
      dots.forEach((d) => {
        const dotRad = degToRad(d.angleDeg);
        const dr = d.radiusFrac * r;
        const dx = cx + Math.sin(dotRad) * dr;
        const dy = cy - Math.cos(dotRad) * dr;

        // angular diff in degrees normalized 0..180
        let angDiff = Math.abs(((beamAngleDeg - d.angleDeg + 540) % 360) - 180);
        const THRESH = FULL_CIRCLE ? 3.5 : 3.6;
        if (angDiff <= THRESH && timeNow - d.lastFlashAt > 140) {
          d.lastFlashAt = timeNow;
        }

        // ease the flash intensity based on lastFlashAt
        const age = (timeNow - d.lastFlashAt) / 1000; // seconds
        let intensity = 0.04; // base subtle presence
        if (age < 0.6) {
          intensity = 0.12 + pulseEase(1 - age / 0.6) * 0.88; // peaks near 1, fades to base
        }

        // draw glow + core
        ctx.save();
        ctx.globalAlpha = Math.min(1, intensity);
        ctx.beginPath();
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.shadowColor = `rgba(255,80,80,${0.6 * Math.min(1, intensity)})`;
        ctx.shadowBlur = 10 * Math.min(1, intensity);
        ctx.arc(dx, dy, d.baseSize, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // finally draw logo (always on top)
      ctx.save();
      const centerX = cx;
      const centerY = cy + 36;
      // gentle glow behind icon
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,40,40,0.08)";
      ctx.shadowColor = "rgba(255,40,40,0.36)";
      ctx.shadowBlur = 24;
      ctx.arc(centerX, centerY, Math.max(30, (r / 420) * 40), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // icon background + image, crisp (no shadow)
      ctx.save();
      ctx.beginPath();
      ctx.fillStyle = "rgba(18,18,18,0.95)";
      const iconBgR = Math.max(14, (r / 420) * 18);
      ctx.arc(centerX, centerY, iconBgR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      ctx.stroke();

      const imgEl = imgRef.current;
      if (imgEl && imgEl.complete) {
        const size = Math.max(18, (r / 420) * 24);
        ctx.drawImage(
          imgEl,
          centerX - size / 2,
          centerY - size / 2,
          size,
          size
        );
      }
      ctx.restore();

      rafRef.current = requestAnimationFrame(frame);
    }

    // start animation
    rafRef.current = requestAnimationFrame(frame);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  // canvas is transparent (page background shows through)
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        paddingTop: "10px",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "min(94vw, 900px)",
          height: "min(47vw, 450px)",
          display: "block",
          borderRadius: 6,
          pointerEvents: "none",
          background: "transparent",
        }}
      />
    </div>
  );
};

export default Radar;
