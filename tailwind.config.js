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
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
        fade: { from: { opacity: "0" } },
        rise: { from: { opacity: "0", transform: "translateY(10px)" } },
        pop: { from: { opacity: "0", transform: "scale(0.96)" } },
        grow: { from: { transform: "scaleY(0)" } },
      },
      // "backwards" leaves no transform behind, which dragging depends on
      animation: {
        float: "float 7s ease-in-out infinite",
        fade: "fade 0.25s ease-out backwards",
        rise: "rise 0.45s ease-out backwards",
        pop: "pop 0.18s ease-out backwards",
        grow: "grow 0.6s ease-out backwards",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(100deg, #6B48CF, #A8439C)",
      },
    },
  },
  plugins: [],
};
