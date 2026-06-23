import {
  IRAN_MAP_PATH,
  IRAN_MAP_VARIANTS,
  IRAN_MAP_VIEWBOX,
  type IranMapPoint,
  type IranMapVariant,
} from "@/lib/iranMap";

export type IranMapMarkerStyle = "news" | "hero";

export type IranMapProps = {
  points?: IranMapPoint[];
  variant?: IranMapVariant;
  markerStyle?: IranMapMarkerStyle;
  activePointId?: string | null;
  className?: string;
  svgClassName?: string;
  ariaHidden?: boolean;
  fillId?: string;
};

function NewsMarker({ point }: { point: IranMapPoint }) {
  return (
    <g>
      <circle cx={point.x} cy={point.y} r="2.2" fill="var(--color-accent)" />
      <circle
        cx={point.x}
        cy={point.y}
        r="4"
        fill="none"
        stroke="var(--color-accent)"
        strokeOpacity="0.35"
        strokeWidth="0.5"
      />
    </g>
  );
}

function HeroMarker({
  point,
  isActive,
}: {
  point: IranMapPoint;
  isActive: boolean;
}) {
  return (
    <g className={`iran-map__marker${isActive ? " is-active" : ""}`}>
      <circle
        cx={point.x}
        cy={point.y}
        r="2.6"
        className="iran-map__ring"
        style={{ animationDelay: `${markerPulseDelay(point)}s` }}
      />
      <circle
        className="iran-map__dot"
        cx={point.x}
        cy={point.y}
        r="1.5"
        style={{ animationDelay: `${markerPulseDelay(point) + 0.12}s` }}
      />
    </g>
  );
}

function markerPulseDelay(point: IranMapPoint) {
  return ((point.x * 17 + point.y * 13) % 120) / 100;
}

export function IranMap({
  points = [],
  variant = "light",
  markerStyle = "news",
  activePointId = null,
  className = "",
  svgClassName = "",
  ariaHidden = true,
  fillId = "iran-map-fill",
}: IranMapProps) {
  const palette = IRAN_MAP_VARIANTS[variant];

  return (
    <div className={`iran-map ${className}`.trim()}>
      <svg
        viewBox={IRAN_MAP_VIEWBOX}
        className={`iran-map__svg ${svgClassName}`.trim()}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden={ariaHidden}
        focusable="false"
      >
        {variant === "dark" ? (
          <defs>
            <linearGradient id={fillId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.14)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.04)" />
            </linearGradient>
          </defs>
        ) : null}

        <path
          d={IRAN_MAP_PATH}
          className="iran-map__country"
          fill={variant === "dark" ? `url(#${fillId})` : palette.fill}
          stroke={palette.stroke}
          strokeWidth={palette.strokeWidth}
          strokeLinejoin="round"
        />

        {points.map((point) =>
          markerStyle === "hero" ? (
            <HeroMarker
              key={point.id}
              point={point}
              isActive={activePointId === point.id}
            />
          ) : (
            <NewsMarker key={point.id} point={point} />
          ),
        )}
      </svg>
    </div>
  );
}
