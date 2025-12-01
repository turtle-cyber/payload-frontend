// Radar.tsx
import React, { useRef, useEffect } from "react";
import { icon } from "../helpers/assetExport";

/**
 * Canvas-based semicircle radar inspired by I2Djs radar example.
 * - Beam is a single thin gradient line with a fading trail (no wedge fill)
 * - Beam sweeps from -90deg to +90deg (top semicircle). Change FULL_CIRCLE = true for full sweep.
 * - Dots flash when beam passes their angle.
 * - Arcs and center logo are drawn after beam so logo is on top.
 *
 * Key tuning constants below.
 */

const FULL_CIRCLE = false; // false => semicircle ( -90 -> 90 ). true => full circle sweep
const SWEEP_SEC = 3.6; // seconds per full sweep (semicircle pass)
const BEAM_COLOR = "#ff3b3b"; // beam primary color (change to any hex)
const RING_COLOR = "rgba(255,255,255,0.06)"; // rings color
const BACKGROUND = "#060606"; // canvas background (you can keep transparent if you prefer)
const DOT_COLOR = "rgba(255,255,255,0.95)";

type DotDef = {
  angleDeg: number;
  radiusFrac: number;
  size: number;
  lastFlashAt: number;
};

const Radar: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    if (!canvas) return;

    const ctx = canvas.getContext("2d")!;
    let dpr = window.devicePixelRatio || 1;

    // sizing based on container width (responsive)
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      // height is half of width to form semicircle look
      canvas.height = Math.round(rect.width * 0.5 * dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.width * 0.5}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // clear background on resize
      ctx.fillStyle = BACKGROUND;
      ctx.fillRect(0, 0, rect.width, rect.width * 0.5);
    };

    // Initial resize
    resize();
    // keep responsive
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // geometry (in CSS pixels)
    const width = () => canvas.getBoundingClientRect().width;
    const height = () => canvas.getBoundingClientRect().height;
    const cx = () => width() / 2;
    const cy = () => height(); // center placed at bottom of canvas (so top half is visible)
    const outerR = () => Math.min(width(), height() * 2) * 0.45; // slightly inset

    // prepare dots (angles in degrees measured from up: 0 = up, positive to the right)
    // Place sample dots on different rings and angles
    const dots: DotDef[] = [
      { angleDeg: -60, radiusFrac: 0.78, size: 8, lastFlashAt: 0 },
      { angleDeg: -15, radiusFrac: 0.95, size: 7, lastFlashAt: 0 },
      { angleDeg: 35, radiusFrac: 0.6, size: 6, lastFlashAt: 0 },
    ];

    // beam params
    const startAngle = FULL_CIRCLE ? -180 : -90;
    const endAngle = FULL_CIRCLE ? 180 : 90;
    const sweepRange = endAngle - startAngle; // degrees
    const sweepDuration = SWEEP_SEC; // seconds for full sweep from start -> end
    let startTime = performance.now();

    // helpers
    const degToRad = (d: number) => (d * Math.PI) / 180;

    // draw static rings (we'll redraw every frame so they stay above beam)
    function drawRings() {
      ctx.save();
      ctx.lineWidth = 2;
      ctx.strokeStyle = RING_COLOR;
      ctx.beginPath();
      // four rings
      [0.95, 0.73, 0.5, 0.28].forEach((f) => {
        const r = outerR() * f;
        ctx.beginPath();
        ctx.arc(cx(), cy(), r, Math.PI, 0, false); // top semicircle (pi to 0)
        ctx.stroke();
      });
      ctx.restore();
    }

    // main animation
    function frame(now: number) {
      const rectW = width();
      const rectH = height();
      const cxv = cx();
      const cyv = cy();
      const r = outerR();

      const elapsed = (now - startTime) / 1000; // seconds
      // compute linear position in sweep [0,1], loops back
      const tLoop = (elapsed / sweepDuration) % 1;
      // map to angle
      const beamAngleDeg = startAngle + tLoop * sweepRange;
      const beamAngleRad = degToRad(beamAngleDeg);

      // fade previous frame slightly (draw translucent rect) -> produces trailing effect
      // using globalCompositeOperation = 'source-over' and fill rgba with low alpha
      ctx.save();
      ctx.globalCompositeOperation = "source-over";
      // faded fill to slowly erase: tune alpha (0.12) for faster fade, 0.04 for longer trails
      ctx.fillStyle = "rgba(6,6,6,0.14)";
      ctx.fillRect(0, 0, rectW, rectH);
      ctx.restore();

      // optionally draw the background darker under everything
      // ctx.fillStyle = BACKGROUND;
      // ctx.fillRect(0, 0, rectW, rectH);

      // draw beam (thin gradient line) -> behind rings and logo
      ctx.save();
      ctx.translate(cxv, cyv);

      // compute tip coordinates (beam points upward in local coords)
      const tipX = Math.sin(beamAngleRad) * r;
      const tipY = -Math.cos(beamAngleRad) * r;

      // create gradient along beam from center -> tip
      const grad = ctx.createLinearGradient(0, 0, tipX, tipY);
      // soft near center -> stronger near tip
      grad.addColorStop(0, "rgba(255,80,80,0.06)");
      grad.addColorStop(0.6, "rgba(255,30,30,0.5)");
      grad.addColorStop(1, `rgba(255,40,40,0.98)`);

      ctx.strokeStyle = grad;
      ctx.lineWidth = Math.max(2, (r / 420) * 6); // scale beam width roughly
      ctx.lineCap = "round";

      // rotate context so beam is drawn at 0deg and we rotate canvas
      ctx.rotate(beamAngleRad);

      // draw beam from center upward
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();

      // draw small bright tip (circle) at end
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,200,200,0.98)";
      const tipRadius = Math.max(4, (r / 420) * 10);
      ctx.arc(0, -r, tipRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // draw rings on top of beam (so arcs remain visible)
      drawRings();

      // draw dots; detect if beam is near dot angle -> flash
      dots.forEach((dot) => {
        // transform dot polar to canvas coords
        const dotRad = degToRad(dot.angleDeg);
        const dr = dot.radiusFrac * r;
        const dx = cxv + Math.sin(dotRad) * dr;
        const dy = cyv - Math.cos(dotRad) * dr;

        // determine angular distance between beam and dot
        let angDiff = Math.abs(
          ((beamAngleDeg - dot.angleDeg + 540) % 360) - 180
        ); // normalized difference
        // if small enough (within threshold), trigger flash
        const THRESH = FULL_CIRCLE ? 4 : 3.5; // degrees threshold
        const nowSec = now;
        if (angDiff <= THRESH && nowSec - dot.lastFlashAt > 200) {
          dot.lastFlashAt = nowSec;
        }

        // flash logic: if lastFlashAt recent, draw bright
        const flashAge = (nowSec - dot.lastFlashAt) / 1000; // seconds
        let alpha = 0.08;
        if (flashAge < 0.5) {
          // quick bright pulse then fade
          alpha = 0.2 + (0.5 - flashAge) * 1.6; // ranges ~0.2 -> 1.0
        }

        // base dot
        ctx.save();
        ctx.beginPath();
        ctx.fillStyle = DOT_COLOR;
        ctx.globalAlpha = Math.min(1, alpha);
        // outer glow
        ctx.shadowColor = `rgba(255,90,90,${0.6 * alpha})`;
        ctx.shadowBlur = 12 * alpha;
        ctx.arc(dx, dy, dot.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // draw center logo on top of everything
      // we draw a glow and then the image/icon
      ctx.save();
      const centerX = cxv;
      const centerY = cyv + 36; // slight offset so it sits on baseline
      // glow
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,30,30,0.12)";
      ctx.shadowColor = "rgba(255,30,30,0.55)";
      ctx.shadowBlur = 36;
      ctx.arc(centerX, centerY, Math.max(26, (r / 420) * 44), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // draw a simple circle for the logo (you may draw the actual image with drawImage)
      ctx.save();
      ctx.beginPath();
      ctx.fillStyle = "#111"; // logo background
      ctx.arc(centerX, centerY, Math.max(14, (r / 420) * 18), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // You can draw your icon image centered here using drawImage if you want:
      // const img = new Image();
      // img.src = icon; // ensure CORS if remote
      // img.onload = () => ctx.drawImage(img, centerX - 12, centerY - 12, 24, 24);

      rafRef.current = requestAnimationFrame(frame);
    }

    // start loop
    rafRef.current = requestAnimationFrame(frame);

    return () => {
      // cleanup
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      ro.disconnect();
    };
  }, []);

  // render responsive canvas
  return (
    <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <canvas
        ref={canvasRef}
        style={{
          width: "min(94vw, 900px)",
          height: "min(47vw, 450px)",
          display: "block",
          borderRadius: 6,
        }}
      />
    </div>
  );
};

export default Radar;
