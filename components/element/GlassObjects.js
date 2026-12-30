import { useId } from "react";

// Glass clock, check mark and calendar for the landing page.
// Without animation each one rests in its finished state.

function GlassFill({ id }) {
  return (
    <>
      <linearGradient id={`${id}glass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".35" stopColor="#D5D8FA" />
        <stop offset=".7" stopColor="#D3B2EF" />
        <stop offset="1" stopColor="#F6BCBA" />
      </linearGradient>
      <linearGradient id={`${id}side`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#B9A4F0" />
        <stop offset=".6" stopColor="#A77BDD" />
        <stop offset="1" stopColor="#E39BC4" />
      </linearGradient>
      <linearGradient id={`${id}brand`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#6B48CF" />
        <stop offset="1" stopColor="#A8439C" />
      </linearGradient>
      <linearGradient id={`${id}shine`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".9" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
    </>
  );
}

export function GlassClock({ className = "" }) {
  const id = useId();
  const fill = (name) => `url(#${id}${name})`;
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <GlassFill id={id} />
      </defs>
      <circle cx="63" cy="64" r="53" fill={fill("side")} />
      <circle
        cx="58"
        cy="57"
        r="53"
        fill={fill("glass")}
        stroke="#fff"
        strokeWidth="2"
      />
      <circle cx="58" cy="57" r="40" fill="#fff" fillOpacity=".72" />
      <g stroke="#6B48CF" strokeWidth="3" strokeLinecap="round">
        {[0, 90, 180, 270].map((angle) => (
          <path
            key={angle}
            d="M58 22v5"
            transform={`rotate(${angle} 58 57)`}
          />
        ))}
      </g>
      <g transform="translate(58 57)" fill="none" strokeLinecap="round">
        <g transform="rotate(-60)">
          <path
            d="M0 0V-18"
            stroke="#221F47"
            strokeWidth="5"
            className="animate-[turn_72s_linear_infinite]"
          />
        </g>
        <g transform="rotate(60)">
          <path
            d="M0 0V-27"
            stroke="#A8439C"
            strokeWidth="3.5"
            className="animate-[turn_6s_linear_infinite]"
          />
        </g>
        <circle r="4" fill="#221F47" />
      </g>
      <path
        d="M16 46A45 45 0 0 1 58 11"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GlassCheck({ className = "" }) {
  const id = useId();
  const fill = (name) => `url(#${id}${name})`;
  const check = "M33 58l17 17 33-37";
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <GlassFill id={id} />
      </defs>
      <rect x="15" y="16" width="100" height="100" rx="30" fill={fill("side")} />
      <rect
        x="6"
        y="5"
        width="102"
        height="102"
        rx="30"
        fill={fill("glass")}
        stroke="#fff"
        strokeWidth="2"
      />
      <path
        d="M36 10H78A25 25 0 0 1 103 35V40C75 34 40 38 11 56V35A25 25 0 0 1 36 10Z"
        fill={fill("shine")}
      />
      <g
        fill="none"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={check} stroke="#fff" strokeOpacity=".75" />
        <path
          d={check}
          pathLength="1"
          strokeDasharray="1"
          stroke={fill("brand")}
          className="animate-draw"
        />
      </g>
    </svg>
  );
}

const DAYS = [0, 1, 2, 3, 4];

export function GlassCalendar({ className = "" }) {
  const id = useId();
  const fill = (name) => `url(#${id}${name})`;
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <GlassFill id={id} />
      </defs>
      <rect x="15" y="21" width="100" height="94" rx="22" fill={fill("side")} />
      <rect
        x="6"
        y="12"
        width="102"
        height="95"
        rx="22"
        fill={fill("glass")}
        stroke="#fff"
        strokeWidth="2"
      />
      <path
        d="M28 13H86A21 21 0 0 1 107 34V40H7V34A21 21 0 0 1 28 13Z"
        fill={fill("brand")}
        fillOpacity=".85"
      />
      <path
        d="M34 5v15M80 5v15"
        stroke="#fff"
        strokeWidth="7"
        strokeLinecap="round"
      />
      {[0, 1, 2, 3, 4, 5].map((day) => {
        const box = {
          x: 20 + (day % 3) * 27,
          y: 51 + Math.floor(day / 3) * 26,
          width: 20,
          height: 19,
          rx: 6,
        };
        return (
          <g key={day}>
            <rect {...box} fill="#fff" fillOpacity=".75" />
            {DAYS.includes(day) && (
              <rect
                {...box}
                fill={day === 4 ? "#D9558F" : "#6B48CF"}
                className="animate-day"
                style={{ animationDelay: `${day * 1.4}s` }}
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
