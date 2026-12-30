import { useId } from "react";

// Decorative glass sphere, cube and ring drawn with SVG gradients.
export function Sphere({ className = "" }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}b`} cx="35%" cy="28%" r="78%">
          <stop offset="0" stopColor="#fff" stopOpacity=".95" />
          <stop offset=".4" stopColor="#C3C7F4" stopOpacity=".55" />
          <stop offset=".75" stopColor="#C8A8E9" stopOpacity=".75" />
          <stop offset="1" stopColor="#F6BCBA" stopOpacity=".9" />
        </radialGradient>
      </defs>
      <circle
        cx="50"
        cy="50"
        r="48"
        fill={`url(#${id}b)`}
        stroke="#fff"
        strokeOpacity=".8"
      />
      <ellipse
        cx="35"
        cy="26"
        rx="15"
        ry="8"
        fill="#fff"
        opacity=".8"
        transform="rotate(-32 35 26)"
      />
    </svg>
  );
}

export function Cube({ className = "" }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 110" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#C3C7F4" stopOpacity=".9" />
          <stop offset="1" stopColor="#E3AADD" stopOpacity=".8" />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8A8E9" stopOpacity=".95" />
          <stop offset="1" stopColor="#F6BCBA" stopOpacity=".85" />
        </linearGradient>
      </defs>
      <g stroke="#fff" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M50 4 94 28 50 52 6 28Z" fill="#fff" fillOpacity=".7" />
        <path d="M6 28 50 52V104L6 80Z" fill={`url(#${id}l)`} />
        <path d="M94 28 50 52V104L94 80Z" fill={`url(#${id}r)`} />
      </g>
    </svg>
  );
}

export function Ring({ className = "" }) {
  const id = useId();
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".45" stopColor="#C8A8E9" />
          <stop offset="1" stopColor="#F6BCBA" />
        </linearGradient>
      </defs>
      <g fill="none" transform="rotate(-25 50 50)">
        <ellipse
          cx="50"
          cy="50"
          rx="40"
          ry="26"
          stroke={`url(#${id}g)`}
          strokeWidth="13"
          opacity=".85"
        />
        <ellipse
          cx="50"
          cy="47"
          rx="40"
          ry="26"
          stroke="#fff"
          strokeOpacity=".8"
        />
      </g>
    </svg>
  );
}
