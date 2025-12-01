// RadarMotion.tsx
import React from "react";
import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { icon } from "../helpers/assetExport";

const SWEEP_SEC = 3.6; // seconds one pass left->right

/**
 * Responsive SVG radar using Framer Motion.
 * - viewBox is 0 0 1000 500 so sizes are percentages inside.
 * - semicircles are arcs centered at (500, 500) but clipped by viewBox height.
 * - sweep is grouped and rotated around (500, 500)
 */
const Radar: React.FC = () => {
  const ctrX = 500;
  const ctrY = 500; // we use a large Y so top half shows nicely (we clip with viewBox of height 500)
  const controls = useAnimation();

  useEffect(() => {
    // animate rotation from -90 -> +90 and repeat
    controls.start({
      rotate: [-90, 90],
      transition: {
        rotate: {
          repeat: Infinity,
          repeatType: "loop",
          duration: SWEEP_SEC,
          ease: "linear",
        },
      },
    });
  }, [controls]);

  // helper to create an arc path for semicircle with given radius (center at 500,500)
  // Draws top semicircle only (from left to right)
  const semiArcPath = (r: number) => {
    const leftX = ctrX - r;
    const rightX = ctrX + r;
    const topY = ctrY - r;
    // Use an arc command from left point to right point sweeping over top
    return `M ${leftX} ${ctrY} A ${r} ${r} 0 0 1 ${rightX} ${ctrY}`;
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
          height: "min(47vw, 450px)", // half the width visually
          overflow: "visible",
          display: "block",
          pointerEvents: "none",
        }}
        aria-hidden
      >
        <defs>
          {/* gradient for sweep wedge */}
          <linearGradient id="beamGrad" x1="0" x2="1" y1="0.5" y2="0.5">
            <stop offset="0%" stopColor="rgba(255,0,0,0)" />
            <stop offset="40%" stopColor="rgba(255,0,0,0.85)" />
            <stop offset="100%" stopColor="rgba(255,0,0,0)" />
          </linearGradient>

          {/* radial blur filter for soft cone */}
          <filter id="softBlur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" result="blur" />
            <feColorMatrix
              in="blur"
              type="matrix"
              values="0 0 0 0 1
                      0 0 0 0 0.1
                      0 0 0 0 0.1
                      0 0 0 0.6"
            />
          </filter>

          {/* glow filter for center */}
          <filter id="centerGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="16" result="g1" />
            <feMerge>
              <feMergeNode in="g1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background dark mask to soften edges (optional) */}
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

        {/* sweep group rotated around the center (500,500). We use a large circle wedge clipped by viewBox */}
        <motion.g
          animate={controls}
          style={{
            transformOrigin: `${ctrX}px ${ctrY}px`,
            pointerEvents: "none",
          }}
        >
          {/* soft cone (blurred) - a big sector approximated by a circular path with gradient fill */}
          <path
            d={`
              M ${ctrX} ${ctrY} 
              L ${ctrX - 420} ${ctrY} 
              A 420 420 0 0 1 ${ctrX + 420} ${ctrY}
              Z
            `}
            fill="url(#beamGrad)"
            opacity={0.25}
            filter="url(#softBlur)"
            style={{ mixBlendMode: "screen" }}
          />

          {/* sharper beam overlay (narrower wedge): */}
          <path
            d={`
              M ${ctrX} ${ctrY}
              L ${ctrX - 260} ${ctrY}
              A 260 260 0 0 1 ${ctrX + 260} ${ctrY}
              Z
            `}
            fill="url(#beamGrad)"
            opacity={0.95}
            style={{ mixBlendMode: "screen", filter: "blur(3px)" }}
          />

          {/* crisp baseline streak (thin rect-like) */}
          <rect
            x={ctrX - 260}
            y={ctrY - 6}
            width={520}
            height={12}
            rx={12}
            fill="url(#beamGrad)"
            opacity={0.95}
            style={{
              mixBlendMode: "screen",
              transformOrigin: `${ctrX}px ${ctrY}px`,
            }}
          />
        </motion.g>

        {/* Center glow + icon (we position icon at baseline center) */}
        {/* Glow circle (animated using CSS keyframes below) */}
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
          {/* image as foreignObject for better layout or use <image> */}
          <image
            href={icon}
            x={-16}
            y={-16}
            width={32}
            height={32}
            style={{ filter: "drop-shadow(0 0 10px rgba(255,0,0,0.45))" }}
          />
        </g>

        {/* small decorative pings (scale with viewBox coords) */}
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

        {/* CSS animations via <style> inside SVG? We add global style below */}
      </svg>

      {/* CSS: center pulse etc. */}
      <style>{`
        /* center pulse animation for the glow circle: scale & opacity */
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
