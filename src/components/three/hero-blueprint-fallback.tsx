import { cn } from "@/lib/cn";

type HeroBlueprintFallbackProps = {
  isFocused?: boolean;
  className?: string;
  modeLabel?: string;
};

/**
 * Lightweight 2D SVG isometric architectural blueprint representing the
 * 3-tier Modular System Lattice (UI / .NET API Core / Data & AI).
 * Serves as immediate SSR shell, reduced-motion view, and non-WebGL fallback.
 */
export function HeroBlueprintFallback({
  isFocused = false,
  className,
  modeLabel = "ARCH // BLUEPRINT",
}: HeroBlueprintFallbackProps) {
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden select-none",
        className
      )}
    >
      {/* Subtle radial obsidian studio glow */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute h-64 w-64 rounded-full blur-3xl transition-opacity duration-500",
          isFocused ? "opacity-35" : "opacity-20"
        )}
        style={{
          background:
            "radial-gradient(circle, rgba(229,169,60,0.45) 0%, rgba(125,211,252,0.18) 55%, transparent 75%)",
        }}
      />

      <svg
        viewBox="0 0 420 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Modular software system architecture diagram"
        className="relative z-10 h-full max-h-[380px] w-full max-w-[380px]"
      >
        {/* Outer architectural coordinate frame */}
        <rect
          x="26"
          y="26"
          width="368"
          height="368"
          stroke="rgba(255,255,255,0.08)"
          strokeDasharray="4 6"
        />
        <line
          x1="210"
          y1="26"
          x2="210"
          y2="394"
          stroke="rgba(255,255,255,0.06)"
        />
        <line
          x1="26"
          y1="210"
          x2="394"
          y2="210"
          stroke="rgba(255,255,255,0.06)"
        />

        {/* Vertical data-bus conduits */}
        <g stroke="rgba(125,211,252,0.32)" strokeWidth="1" strokeDasharray="3 4">
          <line x1="120" y1="128" x2="120" y2="292" />
          <line x1="300" y1="128" x2="300" y2="292" />
          <line x1="210" y1="88" x2="210" y2="332" />
        </g>

        {/* Bottom Tier: Data & AI Persistence Plane */}
        <g className="transition-transform duration-500">
          <polygon
            points="210,248 336,296 210,344 84,296"
            fill="rgba(17, 19, 24, 0.92)"
            stroke="rgba(125, 211, 252, 0.45)"
            strokeWidth="1.25"
          />
          <polygon
            points="210,264 302,296 210,328 118,296"
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="1"
          />
          {/* Node dots */}
          <circle cx="152" cy="296" r="2.5" fill="#7DD3FC" />
          <circle cx="210" cy="274" r="2.5" fill="#7DD3FC" />
          <circle cx="268" cy="296" r="2.5" fill="#7DD3FC" />
          <circle cx="210" cy="318" r="2.5" fill="#E5A93C" />
        </g>

        {/* Middle Tier: .NET & API Domain Core */}
        <g className="transition-transform duration-500">
          <polygon
            points="210,162 336,210 210,258 84,210"
            fill="rgba(23, 26, 33, 0.9)"
            stroke={isFocused ? "#E5A93C" : "rgba(229, 169, 60, 0.72)"}
            strokeWidth="1.4"
          />
          {/* Central Core Prism */}
          <polygon
            points="210,180 248,210 210,240 172,210"
            fill="rgba(229, 169, 60, 0.14)"
            stroke="#E5A93C"
            strokeWidth="1.5"
          />
          <circle cx="210" cy="210" r="6" fill="#E5A93C" />
          <ellipse
            cx="210"
            cy="210"
            rx="68"
            ry="26"
            stroke="rgba(229, 169, 60, 0.35)"
            strokeDasharray="5 4"
          />
        </g>

        {/* Top Tier: Presentation / Angular & React Plane */}
        <g className="transition-transform duration-500">
          <polygon
            points="210,76 336,124 210,172 84,124"
            fill="rgba(17, 19, 24, 0.88)"
            stroke="rgba(244, 244, 240, 0.55)"
            strokeWidth="1.25"
          />
          <line
            x1="147"
            y1="100"
            x2="273"
            y2="148"
            stroke="rgba(125, 211, 252, 0.45)"
            strokeWidth="1"
          />
          <line
            x1="273"
            y1="100"
            x2="147"
            y2="148"
            stroke="rgba(125, 211, 252, 0.45)"
            strokeWidth="1"
          />
          <circle cx="210" cy="124" r="3" fill="#F4F4F0" />
        </g>

        {/* Coordinate labels */}
        <text
          x="38"
          y="46"
          fill="rgba(156, 163, 175, 0.7)"
          fontFamily="monospace"
          fontSize="9"
          letterSpacing="1.6"
        >
          {modeLabel}
        </text>
        <text
          x="312"
          y="382"
          fill="rgba(229, 169, 60, 0.75)"
          fontFamily="monospace"
          fontSize="9"
          letterSpacing="1.4"
        >
          L1 · L2 · L3
        </text>
      </svg>
    </div>
  );
}
