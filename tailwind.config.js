/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/lib/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          950: "#030610",
          900: "#070b16",
          850: "#0b1020",
          800: "#101827",
          700: "#162233"
        },
        elite: {
          cyan: "#2ee8ff",
          blue: "#438cff",
          green: "#21f59b",
          red: "#ff4f6a",
          amber: "#ffcc66",
          violet: "#9b7cff"
        }
      },
      boxShadow: {
        glow: "0 0 34px rgba(46, 232, 255, 0.24)",
        profit: "0 0 28px rgba(33, 245, 155, 0.28)",
        loss: "0 0 28px rgba(255, 79, 106, 0.26)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Sora", "Inter", "ui-sans-serif", "system-ui"]
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "1" }
        },
        marquee: {
          to: { transform: "translateX(-50%)" }
        }
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        pulseGlow: "pulseGlow 2.4s ease-in-out infinite",
        marquee: "marquee 35s linear infinite"
      }
    }
  },
  plugins: []
};
