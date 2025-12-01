// RadarMotion.tsx
import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { icon } from "../helpers/assetExport";

const SWEEP_SEC = 3.6; // seconds for one full rotation

/**
 * Responsive SVG radar using Framer Motion.
 * - viewBox is 0 0 1000 500 so sizes are percentages inside.
 * - semicircles are arcs centered at (500, 500) but clipped by viewBox height.
 * - sweep is a narrow wedge that rotates around (500, 500)
 */
const Radar: React.FC = () => {
  const ctrX = 500;
  const ctrY = 500;
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      rotate: [-90, 90],
      transition: {
        rotate: {
          repeat: Infinity,
          repeatType: "loop", // sweep back and forth
          duration: SWEEP_SEC,
          ease: "linear",
        },
      },
    });
  }, [controls]);

  // helper to create an arc path for semicircle with given radius
  const semiArcPath = (r: number) => {
    const leftX = ctrX - r;
    const rightX = ctrX + r;
    return `M ${leftX} ${ctrY} A ${r} ${r} 0 0 1 ${rightX} ${ctrY}`;
  };

  // Create a narrow wedge/pie-slice path for the sweep beam
  // angleSpread is in degrees (half-angle of the wedge)
  const createWedgePath = (radius: number, angleSpread: number = 15) => {
    const angleRad = (angleSpread * Math.PI) / 180;
    // Points at the edge of the wedge (relative to pointing straight up, i.e., -90°)
    const x1 = ctrX + radius * Math.sin(-angleRad);
    const y1 = ctrY - radius * Math.cos(-angleRad);
    const x2 = ctrX + radius * Math.sin(angleRad);
    const y2 = ctrY - radius * Math.cos(angleRad);

    // Large arc flag is 0 since our angle is small
    return `M ${ctrX} ${ctrY} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;
  };

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: "center",
        paddingBottom: 12,
      }}
    >
      <svg
        viewBox="0 0 1000 500"
        preserveAspectRatio="xMidYMid meet"
        style={{
          width: "min(94vw, 900px)",
          height: "min(47vw, 450px)",
          overflow: "visible",
          display: "block",
          pointerEvents: "none",
        }}
        aria-hidden
      >
        <defs>
          {/* Radial gradient for sweep wedge - fades from center outward */}
          <radialGradient id="beamRadialGrad" cx="0%" cy="100%" r="100%">
            <stop offset="0%" stopColor="rgba(255,60,60,0.9)" />
            <stop offset="60%" stopColor="rgba(255,30,30,0.4)" />
            <stop offset="100%" stopColor="rgba(255,0,0,0)" />
          </radialGradient>

          {/* Linear gradient for the sweep line */}
          <linearGradient id="lineGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="rgba(255,80,80,1)" />
            <stop offset="70%" stopColor="rgba(255,40,40,0.6)" />
            <stop offset="100%" stopColor="rgba(255,0,0,0)" />
          </linearGradient>

          {/* Soft blur filter */}
          <filter id="softBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="8" />
          </filter>

          {/* Glow filter for the sweep line */}
          <filter id="lineGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Concentric semicircles */}
        <g
          stroke="rgba(200,24,24,0.23)"
          strokeWidth={3}
          fill="none"
          pointerEvents="none"
        >
          <path d={semiArcPath(420)} />
          <path d={semiArcPath(320)} />
          <path d={semiArcPath(220)} />
          <path d={semiArcPath(120)} />
        </g>

        {/* Sweep group - narrow wedge that rotates */}
        <motion.g
          animate={controls}
          style={{
            transformOrigin: `50% 50%`,
            pointerEvents: "none",
          }}
        >
          {/* Soft outer glow wedge (wider, more transparent) */}
          <path
            d={createWedgePath(440, 25)}
            fill="url(#beamRadialGrad)"
            opacity={0.3}
            filter="url(#softBlur)"
            style={{ mixBlendMode: "screen" }}
          />

          {/* Main sweep wedge */}
          <path
            d={createWedgePath(420, 18)}
            fill="url(#beamRadialGrad)"
            opacity={0.6}
            style={{ mixBlendMode: "screen" }}
          />

          {/* Sharp leading edge line */}
          <line
            x1={ctrX}
            y1={ctrY}
            x2={ctrX}
            y2={ctrY - 420}
            stroke="url(#lineGrad)"
            strokeWidth={3}
            filter="url(#lineGlow)"
            opacity={0.9}
          />
        </motion.g>

        {/* Center glow + icon */}
        <g transform={`translate(${ctrX}, ${ctrY + 40})`} pointerEvents="auto">
          <circle
            r={76}
            fill="rgba(200,20,20,0.22)"
            style={{ filter: "blur(26px)" }}
            className="radar-center-glow"
          />
          <circle
            r={28}
            fill="rgba(20,20,20,0.9)"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={1}
            style={{ filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.6))" }}
          />
          <image
            href={icon}
            x={-16}
            y={-16}
            width={32}
            height={32}
            style={{ filter: "drop-shadow(0 0 10px rgba(255,0,0,0.45))" }}
          />
        </g>

        {/* Decorative pings */}
        <circle
          cx={620}
          cy={160}
          r={6}
          fill="rgba(255,50,50,0.95)"
          opacity={0.95}
          style={{ filter: "blur(2px)" }}
        />
        <circle
          cx={330}
          cy={220}
          r={5}
          fill="rgba(255,50,50,0.95)"
          opacity={0.95}
          style={{ filter: "blur(2px)" }}
        />
      </svg>

      <style>{`
        @keyframes centerPulse {
          0% { transform: scale(0.98); opacity: 0.95; }
          45% { transform: scale(1.06); opacity: 0.7; }
          100% { transform: scale(0.98); opacity: 0.95; }
        }
        .radar-center-glow {
          transform-origin: center;
          animation: centerPulse 2.6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default Radar;
