import { icon } from "../helpers/assetExport";

const Radar: React.FC = () => {
  return (
    <div className="relative w-full h-[400px] flex items-center justify-center">
      {/* Radar circles */}
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Outer circles */}
        {[750, 600, 450, 300].map((size, index) => (
          <div
            key={index}
            className="absolute rounded-full border border-2 border-red-500/20"
            style={{
              width: `${size}px`,
              height: `${size}px`,
            }}
          />
        ))}

        {/* Radar sweep animation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="radar-sweep"
            style={{
              width: "400px",
              height: "400px",
              position: "relative",
            }}
          >
            <div
              className="absolute top-1/2 left-1/2 w-full h-0.5 origin-left animate-radar-sweep"
              style={{
                background:
                  "linear-gradient(90deg, rgba(255,0,0,0) 0%, rgba(255,0,0,0.8) 50%, rgba(255,0,0,0) 100%)",
                transform: "translateY(-50%)",
                animation: "radarSweep 4s linear infinite",
              }}
            />
          </div>
        </div>

        {/* Center logo with glow */}
        <div className="absolute flex items-center justify-center">
          <div className="relative">
            {/* Red glow effect */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 bg-red-600/30 rounded-full blur-3xl animate-pulse" />
            </div>

            {/* Logo */}
            <div className="relative z-10 w-20 h-20 flex items-center justify-center">
              <img
                src={icon}
                alt="Turtleneck Icon"
                className="w-full h-full object-contain filter drop-shadow-[0_0_10px_rgba(255,0,0,0.5)]"
              />
            </div>
          </div>
        </div>

        {/* Radar dots (optional decorative elements) */}
        <div
          className="absolute w-2 h-2 bg-red-500 rounded-full animate-ping"
          style={{ top: "30%", left: "60%" }}
        />
        <div
          className="absolute w-2 h-2 bg-red-500 rounded-full animate-ping animation-delay-1000"
          style={{ top: "50%", left: "25%" }}
        />
        <div
          className="absolute w-2 h-2 bg-red-500 rounded-full animate-ping animation-delay-2000"
          style={{ top: "70%", left: "70%" }}
        />
      </div>

      <style>{`
        @keyframes radarSweep {
          0% {
            transform: translateY(-50%) rotate(0deg);
          }
          100% {
            transform: translateY(-50%) rotate(360deg);
          }
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default Radar;
