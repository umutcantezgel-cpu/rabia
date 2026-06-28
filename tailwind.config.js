/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Outfit", "sans-serif"],
        body: ["Inter", "sans-serif"],
        script: ["Dancing Script", "cursive"] // Keeping for the letter typewriter effect if needed
      },
      colors: {
        // Pink (Primary / Romance)
        pink: {
          500: "#ec4899",
          400: "#f472b6",
          700: "#db2777",
          100: "#fbcfe8",
          "050": "#fde7f0"
        },
        // Brown (Capybara / Warmth)
        brown: {
          500: "#b08968",
          300: "#c19a78",
          700: "#9c6b46",
          muzzle: "#e6ccb2"
        },
        amber: {
          glow: "#d99a5b"
        },
        // Cream / Surfaces
        cream: {
          bg: "#f3e4d6",
          paper: "#fffaf4"
        },
        blush: {
          bg: "#fff5f8"
        },
        lilac: {
          400: "#a78bfa"
        },
        // Text semantics
        text: {
          ink: "#9d174d",
          body: "#6e4655",
          muted: "#8a6457",
          soft: "#a07a6a"
        },
        // Keeping some base variables for gradients if they were explicitly safelisted
        rosewater: "#f8e8ed",
        pearl: "#f7f5ff",
        aurora: "#cfe8ff",
        moonhaze: "#0b1020",
        stardust: "#1b1f3b"
      },
      borderRadius: {
        'card': '24px',
        'btn': '16px',
      },
      boxShadow: {
        glow: "0 0 40px rgba(236, 72, 153, 0.35)", // updated to pink-500 glow
        glass: "0 12px 30px rgba(176,137,104,0.14)" // Capybara warm shadow
      },
      backgroundImage: {
        "aurora-soft": "radial-gradient(1200px circle at 10% 10%, rgba(255,229,212,0.7), transparent 55%), radial-gradient(900px circle at 90% 20%, rgba(233,226,255,0.7), transparent 60%), radial-gradient(800px circle at 50% 80%, rgba(207,232,255,0.6), transparent 55%)",
        "moon-haze": "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.8), rgba(255,255,255,0) 45%), linear-gradient(120deg, rgba(11,16,32,0.95), rgba(27,31,59,0.85))",
        "paper": "linear-gradient(120deg, rgba(255,250,244,0.92), rgba(255,250,244,0.8))" // using cream-paper
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        drift: {
          "0%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(10px, -12px, 0)" },
          "100%": { transform: "translate3d(0, 0, 0)" }
        },
        twinkle: {
          "0%, 100%": { opacity: 0.35, transform: "scale(1)" },
          "50%": { opacity: 1, transform: "scale(1.15)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        }
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
        drift: "drift 10s ease-in-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
        shimmer: "shimmer 10s ease infinite"
      }
    }
  },
  plugins: []
};
