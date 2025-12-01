// Radar.tsx (subtle red scanner, transparent background)
import React, { useRef, useEffect } from "react";
import { icon } from "../helpers/assetExport";

const FULL_CIRCLE = true; // semicircle
const SWEEP_SEC = 10.6;
const RING_COLOR = "rgba(255,255,255,0.06)";
const DOT_COLOR = "rgba(255,255,255,0.9)";

type DotDef = {
  angleDeg: number;
  radiusFrac: number;
  size: number;
  lastFlashAt: number;
};

const Radar: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);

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
    let dpr = window.devicePixelRatio || 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.width * 0.5 * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.width * 0.5}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.width * 0.5);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const width = () => canvas.getBoundingClientRect().width;
    const height = () => canvas.getBoundingClientRect().height;
    const cx = () => width() / 2;
    const cy = () => height();
    const outerR = () => Math.min(width(), height() * 2) * 0.46;

    const dots: DotDef[] = [
      { angleDeg: -60, radiusFrac: 0.78, size: 7, lastFlashAt: 0 },
      { angleDeg: -12, radiusFrac: 0.94, size: 6, lastFlashAt: 0 },
      { angleDeg: 40, radiusFrac: 0.56, size: 5, lastFlashAt: 0 },
    ];

    const startAngle = FULL_CIRCLE ? -180 : -90;
    const endAngle = FULL_CIRCLE ? 180 : 90;
    const sweepRange = endAngle - startAngle;
    const sweepDuration = SWEEP_SEC;
    let startTime = performance.now();

    const degToRad = (d: number) => (d * Math.PI) / 180;

    function drawRings() {
      ctx.save();
      ctx.lineWidth = 2;
      ctx.strokeStyle = RING_COLOR;
      [0.94, 0.74, 0.52, 0.31].forEach((f) => {
        const r = outerR() * f;
        ctx.beginPath();
        ctx.arc(cx(), cy(), r, Math.PI, 0, false);
        ctx.stroke();
      });
      ctx.restore();
    }

    function frame(now: number) {
      const rectW = width();
      const rectH = height();
      const cxv = cx();
      const cyv = cy();
      const r = outerR() * 0.94;

      const elapsed = (now - startTime) / 1000;
      const tLoop = (elapsed / sweepDuration) % 1;
      const beamAngleDeg = startAngle + tLoop * sweepRange;
      const beamAngleRad = degToRad(beamAngleDeg);

      // gentle fade (destination-out) to preserve transparency but slowly remove old trail
      ctx.save();
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.04)"; // slightly smaller alpha => longer subtler trails
      ctx.fillRect(0, 0, rectW, rectH);
      ctx.restore();

      // draw beam (subtle)
      ctx.save();
      ctx.translate(cxv, cyv);

      const tipX = Math.sin(beamAngleRad) * r;
      const tipY = -Math.cos(beamAngleRad) * r;

      const grad = ctx.createLinearGradient(0, 0, tipX, tipY);

      // subtle start
      grad.addColorStop(0.0, "rgba(255,60,60,0.00)");
      grad.addColorStop(0.1, "rgba(255,60,60,0.02)");
      grad.addColorStop(0.25, "rgba(255,50,50,0.04)");

      // mid build
      grad.addColorStop(0.45, "rgba(255,40,40,0.08)");
      grad.addColorStop(0.6, "rgba(255,30,30,0.14)");

      // strong zone (peak)
      grad.addColorStop(0.75, "rgba(255,30,30,0.22)");
      grad.addColorStop(0.85, "rgba(255,30,30,0.28)");

      // tip softened
      grad.addColorStop(1.0, "rgba(255,40,40,0.10)");

      // beam widths: much narrower than before
      const beamW = Math.max(4, (r / 420) * 10); // slimmer scanner
      // soft glow stroke (reduced multiplier)
      ctx.beginPath();
      ctx.lineWidth = beamW * 1.25; // softer but less overpowering
      ctx.strokeStyle = grad;
      ctx.lineCap = "round";
      ctx.globalCompositeOperation = "source-over";
      ctx.rotate(beamAngleRad);
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();

      // core line (even subtler)
      ctx.beginPath();
      ctx.lineWidth = Math.max(1.5, beamW * 0.35);
      ctx.strokeStyle = "rgba(255,40,40,0.25)"; // lower opacity core
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();

      // tip: much smaller and less bright
      ctx.beginPath();
      const tipRadius = Math.max(4, (r / 420) * 8);
      ctx.fillStyle = "rgba(255,80,80,0.65)"; // softer tip color
      ctx.shadowColor = "rgba(255,40,40,0.55)";
      ctx.shadowBlur = 12; // reduced blur
      ctx.arc(0, -r, tipRadius, 0, Math.PI * 2);
      ctx.fill();

      // small bright core inside tip but subdued
      ctx.shadowBlur = 0;
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.beginPath();
      ctx.arc(0, -r, Math.max(1.6, tipRadius * 0.28), 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // rings on top
      drawRings();

      // dots flash when beam passes them (subtle pulse)
      dots.forEach((dot) => {
        const dotRad = degToRad(dot.angleDeg);
        const dr = dot.radiusFrac * r;
        const dx = cxv + Math.sin(dotRad) * dr;
        const dy = cyv - Math.cos(dotRad) * dr;

        let angDiff = Math.abs(
          ((beamAngleDeg - dot.angleDeg + 540) % 360) - 180
        );
        const THRESH = FULL_CIRCLE ? 3.5 : 3.5;
        const nowMs = now;
        if (angDiff <= THRESH && nowMs - dot.lastFlashAt > 180) {
          dot.lastFlashAt = nowMs;
        }

        const flashAge = (nowMs - dot.lastFlashAt) / 1000;
        let alpha = 0.06;
        if (flashAge < 0.5) {
          alpha = 0.18 + (0.5 - flashAge) * 0.8; // more subtle than before
        }

        ctx.save();
        ctx.beginPath();
        ctx.globalAlpha = Math.min(1, alpha);
        ctx.fillStyle = DOT_COLOR;
        ctx.shadowColor = `rgba(255,40,40,${0.45 * Math.min(1, alpha)})`;
        ctx.shadowBlur = 8 * Math.min(1, alpha);
        ctx.arc(dx, dy, dot.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // center logo & gentle glow ON TOP
      ctx.save();
      const centerX = cxv;
      const centerY = cyv + 36;
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,40,40,0.08)"; // subtle red glow
      ctx.shadowColor = "rgba(255,40,40,0.36)";
      ctx.shadowBlur = 24;
      ctx.arc(centerX, centerY, Math.max(28, (r / 420) * 40), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // icon background circle + image
      ctx.save();
      ctx.beginPath();
      ctx.fillStyle = "rgba(18,18,18,0.95)";
      ctx.arc(centerX, centerY, Math.max(14, (r / 420) * 18), 0, Math.PI * 2);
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

    rafRef.current = requestAnimationFrame(frame);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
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
