import { useEffect, useId, useRef } from "react";

const MOUTHS = {
  idle: "M142 206Q160 222 178 206",
  email: "M150 209Q160 216 170 209",
  password: "M150 212H170",
  sad: "M142 217Q160 201 178 217",
  happy: "M138 203Q160 240 182 203Z",
};

const LOOK = 9; // how far the pupils can move

// Glass creature that reacts to the sign in and sign up forms.
// mood: idle (follows the mouse) | email (reads along) | password (covers its
// eyes) | sad | happy. `typed` is the length of the email.
function AuthMascot({ mood, typed = 0, waves, className = "" }) {
  const id = useId();
  const svgRef = useRef(null);
  const fill = (name) => `url(#${id}${name})`;

  useEffect(() => {
    const follow = ({ clientX, clientY }) => {
      const svg = svgRef.current;
      if (!svg) return;
      const box = svg.getBoundingClientRect();
      const x = clientX - (box.left + box.width / 2);
      const y = clientY - (box.top + box.height / 2);
      const reach = LOOK / Math.max(Math.hypot(x, y), 60);
      svg.style.setProperty("--look-x", `${x * reach}px`);
      svg.style.setProperty("--look-y", `${y * reach}px`);
    };
    window.addEventListener("pointermove", follow);
    return () => window.removeEventListener("pointermove", follow);
  }, []);

  // While the email is typed the eyes move along with the text
  const pupils =
    mood === "email"
      ? `translate(${-4 + Math.min(typed, 26) * 0.5}px, 7px)`
      : "translate(var(--look-x, 0px), var(--look-y, 0px))";
  const hides = mood === "password";
  const hello = waves && mood === "idle";
  const motion = { sad: "animate-shake", happy: "animate-hop" }[mood] || "";

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 320 300"
      className={`overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${id}body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset=".35" stopColor="#D3D6FB" />
          <stop offset=".7" stopColor="#D2AEF0" />
          <stop offset="1" stopColor="#F7B9C4" />
        </linearGradient>
        <linearGradient id={`${id}paw`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#CDB0F2" />
        </linearGradient>
        <linearGradient id={`${id}brand`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6B48CF" />
          <stop offset="1" stopColor="#A8439C" />
        </linearGradient>
        <radialGradient id={`${id}glow`}>
          <stop offset="0" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="160" cy="296" rx="112" ry="12" fill="#6B48CF" opacity=".18" />

      <g key={motion} className={motion}>
        <g className="origin-bottom animate-breathe [transform-box:fill-box]">
          <g stroke="#fff" strokeWidth="3" strokeLinejoin="round">
            {/* Ears */}
            <path d="M84 118C62 84 62 44 76 34C94 30 118 54 128 82Z" fill={fill("body")} />
            <path d="M236 118C258 84 258 44 244 34C226 30 202 54 192 82Z" fill={fill("body")} />
            <path
              d="M160 62C226 62 262 116 268 206C271 252 272 294 232 294H88C48 294 49 252 52 206C58 116 94 62 160 62Z"
              fill={fill("body")}
            />
          </g>
          {/* Light inside the glass */}
          <ellipse cx="118" cy="112" rx="58" ry="40" fill={fill("glow")} />
          <path
            d="M72 190C76 138 96 102 126 86"
            fill="none"
            stroke="#fff"
            strokeWidth="8"
            strokeLinecap="round"
            opacity=".85"
          />
          <ellipse cx="96" cy="200" rx="15" ry="9" fill="#E77BB0" opacity=".45" />
          <ellipse cx="224" cy="200" rx="15" ry="9" fill="#E77BB0" opacity=".45" />

          {[122, 198].map((x) => (
            <g key={x} className="origin-center animate-blink [transform-box:fill-box]">
              <circle cx={x} cy="164" r="25" fill="#fff" />
              <g
                style={{ transform: pupils }}
                className="transition-transform duration-150 ease-out"
              >
                <circle cx={x} cy="164" r="14" fill="#221F47" />
                <circle cx={x + 5} cy="158" r="5" fill="#fff" />
              </g>
            </g>
          ))}

          <path
            d={MOUTHS[mood]}
            fill={mood === "happy" ? "#8E2F6E" : "none"}
            stroke="#221F47"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <circle cx="160" cy="258" r="19" fill={fill("brand")} />
          <path
            d="M151 258l6 6 12-13"
            fill="none"
            stroke="#fff"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Paws rest on the body and fly up to cover the eyes */}
          {[
            { x: 82, up: "translate(38px, -88px) rotate(12deg)" },
            { x: 238, up: "translate(-38px, -88px) rotate(-12deg)" },
          ].map(({ x, up }, index) => {
            const raised = hello && index === 1;
            return (
              <g
                key={x}
                style={{
                  transform: hides
                    ? up
                    : raised
                    ? "translate(44px, -96px)"
                    : "none",
                }}
                className="origin-center transition-transform duration-300 ease-out [transform-box:fill-box]"
              >
                <g
                  className={`origin-bottom [transform-box:fill-box] ${
                    raised ? "animate-wave" : ""
                  }`}
                >
                  <ellipse
                    cx={x}
                    cy="252"
                    rx="31"
                    ry="29"
                    fill={fill("paw")}
                    stroke="#fff"
                    strokeWidth="3"
                  />
                  <path
                    d={`M${x - 9} 228v9M${x + 9} 228v9`}
                    stroke="#9A74D8"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </g>
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
}

export default AuthMascot;
