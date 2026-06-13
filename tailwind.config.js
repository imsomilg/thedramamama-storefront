const path = require("path")

module.exports = {
  darkMode: "class",
  presets: [require("@medusajs/ui-preset")],
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
    "./src/modules/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@medusajs/ui/dist/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      transitionProperty: {
        width: "width margin",
        height: "height",
        bg: "background-color",
        display: "display opacity",
        visibility: "visibility",
        padding: "padding-top padding-right padding-bottom padding-left",
      },
      boxShadow: {
        custom: "0px 40px 90px 0px rgba(0, 0, 0, 0.09)",
      },
      colors: {
        baseWhite: "#fafafa",
        baseBlack: "#0b0a0a",
        customPink: "#FE0180",
        primary: {
          main: "#FF0080",
          100: "#ffdbed",
          200: "#ffb6db",
          300: "#ff92c9",
          400: "#ff6db6",
          500: "#ff49a4",
          600: "#ff2492",
          700: "#d9006d",
          800: "#b3005a",
          900: "#8c0046",
          1000: "#660033",
        },
        secondary: {
          main: "#FFC2D4",
          100: "#ffebf1",
          200: "#ffd6e2",
          300: "#ff98b6",
          400: "#ff6d98",
          500: "#ff437a",
          600: "#ff195d",
          700: "#ed0046",
          800: "#c3003a",
          900: "#99002d",
          1000: "#6e0021",
        },
        neutrals: {
          baseWhite: "#fafafa",
          100: "#e4e4e4",
          200: "#cfcece",
          300: "#bab8b8",
          400: "#a5a1a1",
          500: "#908b8b",
          600: "#7a7474",
          700: "#655f5f",
          800: "#4e4949",
          900: "#383434",
          1000: "#221f1f",
        },
        success: {
          main: "#A4F4E7",
          100: "#A4F4E7",
          200: "#15B097",
          300: "#0B7B69",
        },
        warning: {
          main: "#F4C790",
          100: "#A4F4E7",
          200: "#15B097",
          300: "#0B7B69",
        },
        Error: {
          main: "#E4626F",
          100: "#A4F4E7",
          200: "#15B097",
          300: "#0B7B69",
        },
        grey: {
          0: "#FFFFFF",
          5: "#F9FAFB",
          10: "#F3F4F6",
          20: "#E5E7EB",
          30: "#D1D5DB",
          40: "#9CA3AF",
          50: "#6B7280",
          60: "#4B5563",
          70: "#374151",
          80: "#1F2937",
          90: "#111827",
        },
      },
      borderRadius: {
        none: "0px",
        soft: "2px",
        base: "4px",
        rounded: "8px",
        large: "16px",
        circle: "9999px",
      },
      maxWidth: {
        "8xl": "100rem",
      },
      screens: {
        "2xsmall": "320px",
        xsmall: "512px",
        small: "1024px",
        medium: "1280px",
        large: "1440px",
        xlarge: "1680px",
        "2xlarge": "1920px",
        "3xlarge": "2100px",
        "4xlarge": "2400px",
        "between-767-900": { min: "750px", max: "900px" },
        "between-1146-1280": { min: "1146px", max: "1280px" },
      },
      fontSize: {
        "3xl": "2rem",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        sacramento: ["Sacramento", "cursive"],
        preussische: ["Preussische", "sans-serif"],
        reem: ["Reem Kufi Variable", "sans-serif"],
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Ubuntu",
          "sans-serif",
        ],
      },
      keyframes: {
        ring: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        "fade-in-right": {
          "0%": {
            opacity: "0",
            transform: "translateX(10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateX(0)",
          },
        },
        "fade-in-top": {
          "0%": {
            opacity: "0",
            transform: "translateY(-10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "fade-out-top": {
          "0%": {
            height: "100%",
          },
          "99%": {
            height: "0",
          },
          "100%": {
            visibility: "hidden",
          },
        },
        "accordion-slide-up": {
          "0%": {
            height: "var(--radix-accordion-content-height)",
            opacity: "1",
          },
          "100%": {
            height: "0",
            opacity: "0",
          },
        },
        "accordion-slide-down": {
          "0%": {
            "min-height": "0",
            "max-height": "0",
            opacity: "0",
          },
          "100%": {
            "min-height": "var(--radix-accordion-content-height)",
            "max-height": "none",
            opacity: "1",
          },
        },
        enter: {
          "0%": { transform: "scale(0.9)", opacity: 0 },
          "100%": { transform: "scale(1)", opacity: 1 },
        },
        leave: {
          "0%": { transform: "scale(1)", opacity: 1 },
          "100%": { transform: "scale(0.9)", opacity: 0 },
        },
        "slide-in": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
      animation: {
        ring: "ring 2.2s cubic-bezier(0.5, 0, 0.5, 1) infinite",
        "fade-in-right":
          "fade-in-right 0.3s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "fade-in-top": "fade-in-top 0.2s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "fade-out-top":
          "fade-out-top 0.2s cubic-bezier(0.5, 0, 0.5, 1) forwards",
        "accordion-open":
          "accordion-slide-down 300ms cubic-bezier(0.87, 0, 0.13, 1) forwards",
        "accordion-close":
          "accordion-slide-up 300ms cubic-bezier(0.87, 0, 0.13, 1) forwards",
        enter: "enter 200ms ease-out",
        "slide-in": "slide-in 1.2s cubic-bezier(.41,.73,.51,1.02)",
        leave: "leave 150ms ease-in forwards",
      },
    },
  },
  plugins: [require("tailwindcss-radix")()],
}
