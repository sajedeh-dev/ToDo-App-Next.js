/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./utils/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        // Text
        ink: { DEFAULT: "#221F47", muted: "#454069" },
        // Pastel palette (backgrounds and decoration, never text)
        pastel: {
          mist: "#F4E7FB",
          sand: "#F2DDDC",
          peach: "#F6BCBA",
          orchid: "#E3AADD",
          lilac: "#C8A8E9",
          sky: "#C3C7F4",
        },
        // Accent: strong enough for white text
        brand: { DEFAULT: "#6B48CF", dark: "#5636B0", pink: "#A8439C" },
        danger: "#B4234A",
        // Validated as a set for color blindness (charts use them together)
        status: {
          todo: "#C9780F",
          inProgress: "#2793D8",
          review: "#D9558F",
          done: "#6636CC",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "system-ui", "Segoe UI", "sans-serif"],
        display: ['"DM Serif Display"', "Georgia", "serif"],
      },
      borderRadius: { glass: "1.5rem" },
      boxShadow: {
        glass:
          "0 12px 32px -8px rgba(107, 72, 207, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.75)",
        soft: "0 4px 14px -4px rgba(107, 72, 207, 0.18)",
      },
      dropShadow: { object: "0 14px 14px rgba(107, 72, 207, 0.28)" },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        fade: { from: { opacity: "0" } },
        rise: { from: { opacity: "0", transform: "translateY(10px)" } },
        pop: { from: { opacity: "0", transform: "scale(0.96)" } },
        grow: { from: { transform: "scaleY(0)" } },
        // Landing page board. The 12s ones share a timeline and must stay in
        // step: the task leaves at 10%, 34% and 60% and lands in Done at 70%.
        sway: {
          "0%, 100%": { transform: "rotateX(5deg) rotateY(-9deg)" },
          "50%": { transform: "rotateX(1deg) rotateY(3deg)" },
        },
        journey: {
          "0%, 10%": { transform: "none", opacity: "1" },
          "20%, 34%": { transform: "translate(calc(100% + var(--gap)), 0)" },
          "46%, 60%": { transform: "translate(0, calc(100% + var(--gap)))" },
          "70%, 94%": {
            transform:
              "translate(calc(100% + var(--gap)), calc(100% + var(--gap)))",
            opacity: "1",
          },
          "97%": {
            transform:
              "translate(calc(100% + var(--gap)), calc(100% + var(--gap)))",
            opacity: "0",
          },
          "97.01%": { transform: "none", opacity: "0" },
        },
        carry: {
          "0%, 10%, 20%, 34%, 46%, 60%, 70%, 100%": { transform: "none" },
          "13%, 17%, 38%, 42%, 63%, 67%": {
            transform: "scale(1.07) rotate(-3deg)",
          },
        },
        grab: { "0%, 70%": { opacity: "1" }, "74%, 100%": { opacity: "0" } },
        stamp: {
          "0%, 71%, 97%, 100%": { transform: "scale(0)" },
          "75%": { transform: "scale(1.25)" },
          "78%, 96.9%": { transform: "scale(1)" },
        },
        strike: {
          "0%, 71%, 97%, 100%": { transform: "scaleX(0)" },
          "76%, 96.9%": { transform: "scaleX(1)" },
        },
        draw: {
          "0%, 70%": { strokeDashoffset: "1", opacity: "0" },
          "70.5%": { strokeDashoffset: "1", opacity: "1" },
          "78%, 95%": { strokeDashoffset: "0", opacity: "1" },
          "100%": { strokeDashoffset: "0", opacity: "0" },
        },
        day: {
          "0%, 100%": { opacity: "0" },
          "4%, 60%": { opacity: "1" },
          "64%": { opacity: "0" },
        },
        // Sign in page mascot
        breathe: { "50%": { transform: "scale(1.015, 0.98)" } },
        blink: {
          "0%, 94%, 100%": { transform: "none" },
          "97%": { transform: "scaleY(0.08)" },
        },
        wave: {
          "0%, 50%, 100%": { transform: "none" },
          "10%, 30%": { transform: "rotate(16deg)" },
          "20%, 40%": { transform: "rotate(-14deg)" },
        },
        shake: {
          "20%, 60%": { transform: "translateX(-9px)" },
          "40%, 80%": { transform: "translateX(9px)" },
        },
        hop: {
          "30%, 70%": { transform: "translateY(-22px)" },
          "50%": { transform: "none" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.25", transform: "scale(0.7)" },
          "50%": { opacity: "0.95", transform: "none" },
        },
        turn: { to: { transform: "rotate(360deg)" } },
      },
      // "backwards" leaves no transform behind, which dragging depends on
      animation: {
        float: "float 7s ease-in-out infinite",
        fade: "fade 0.25s ease-out backwards",
        rise: "rise 0.45s ease-out backwards",
        pop: "pop 0.18s ease-out backwards",
        grow: "grow 0.6s ease-out backwards",
        sway: "sway 11s ease-in-out infinite",
        journey: "journey 12s ease-in-out infinite",
        carry: "carry 12s ease-in-out infinite",
        grab: "grab 12s linear infinite",
        stamp: "stamp 12s ease-out infinite",
        strike: "strike 12s ease-out infinite",
        draw: "draw 12s ease-out infinite",
        breathe: "breathe 4s ease-in-out infinite",
        blink: "blink 5s ease-in-out infinite",
        wave: "wave 2.6s ease-in-out infinite",
        shake: "shake 0.45s ease-in-out",
        hop: "hop 0.7s ease-out",
        twinkle: "twinkle 4s ease-in-out infinite",
        day: "day 12s ease-out infinite backwards",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(100deg, #6B48CF, #A8439C)",
      },
    },
  },
  plugins: [],
};
