/**
 * Rotating circular seal — the "printed to order" stamp motif.
 * Pure SVG + CSS animation.
 */
export default function Stamp({
  style,
  size = 108,
}: {
  style?: React.CSSProperties;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      style={style}
      aria-hidden="true"
      className="stamp"
    >
      <defs>
        <path
          id="stampPath"
          d="M60,60 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
        />
      </defs>
      <circle
        cx="60"
        cy="60"
        r="58"
        fill="#0a0908"
        stroke="#3b3734"
        strokeWidth="1"
      />
      <g className="stamp-spin-group">
        <text
          fontSize="10.5"
          letterSpacing="3"
          fill="#d0c9c3"
          fontFamily="var(--font-mono)"
        >
          <textPath href="#stampPath">
            · PRINTED TO ORDER · SHIPPED WITH PRIDE ·
          </textPath>
        </text>
      </g>
      <circle
        cx="60"
        cy="60"
        r="17"
        fill="none"
        stroke="#ff073a"
        strokeWidth="1.2"
      />
      <text
        x="60"
        y="64.5"
        textAnchor="middle"
        fontSize="13"
        fill="#ff073a"
        fontFamily="var(--font-display)"
        fontWeight="800"
      >
        HQ
      </text>
    </svg>
  );
}
