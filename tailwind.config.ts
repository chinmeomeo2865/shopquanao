import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      /* ============================================================
         COLOR TOKENS — mapped from CSS variables in globals.css
         Usage: bg-background, text-foreground-muted, border-border-strong
         ============================================================ */
      colors: {
        background: {
          DEFAULT: "hsl(var(--background))",
          subtle:   "hsl(var(--background-subtle))",
        },
        surface: {
          DEFAULT: "hsl(var(--surface))",
          hover:   "hsl(var(--surface-hover))",
          active:  "hsl(var(--surface-active))",
        },
        foreground: {
          DEFAULT:   "hsl(var(--foreground))",
          secondary: "hsl(var(--foreground-secondary))",
          muted:     "hsl(var(--foreground-muted))",
          subtle:    "hsl(var(--foreground-subtle))",
          disabled:  "hsl(var(--foreground-disabled))",
        },
        border: {
          DEFAULT: "hsl(var(--border))",
          strong:  "hsl(var(--border-strong))",
          focus:   "hsl(var(--border-focus))",
        },
        primary: {
          DEFAULT:    "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
          hover:      "hsl(var(--primary-hover))",
          active:     "hsl(var(--primary-active))",
        },
        secondary: {
          DEFAULT:    "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
          hover:      "hsl(var(--secondary-hover))",
        },
        overlay: {
          DEFAULT: "hsl(var(--overlay))",
          light:   "hsl(var(--overlay-light))",
        },
        destructive: {
          DEFAULT:    "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
      },

      /* ============================================================
         TYPOGRAPHY
         ============================================================ */
      fontFamily: {
        sans:    ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-dm-sans)", "var(--font-inter)", "sans-serif"],
        logo:    ["var(--font-logo)", "Georgia", "serif"],   // Playfair Display — logo only
        mono:    ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        "2xs": ["0.625rem", { lineHeight: "1rem" }],         /* 10px — tags */
        xs:    ["0.75rem",  { lineHeight: "1rem" }],          /* 12px — labels */
        sm:    ["0.875rem", { lineHeight: "1.5rem" }],        /* 14px — body */
        base:  ["1rem",     { lineHeight: "1.75rem" }],       /* 16px — body lg */
        lg:    ["1.125rem", { lineHeight: "1.75rem" }],       /* 18px */
        xl:    ["1.25rem",  { lineHeight: "1.75rem" }],       /* 20px */
        "2xl": ["1.5rem",   { lineHeight: "2rem" }],          /* 24px */
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],       /* 30px */
        "4xl": ["2.25rem",  { lineHeight: "2.5rem" }],        /* 36px */
        "5xl": ["3rem",     { lineHeight: "1.1" }],           /* 48px */
        "6xl": ["3.75rem",  { lineHeight: "1.05" }],          /* 60px */
        "7xl": ["4.5rem",   { lineHeight: "1" }],             /* 72px — hero */
        "8xl": ["6rem",     { lineHeight: "1" }],             /* 96px — display */
      },
      letterSpacing: {
        tightest: "-0.05em",
        tighter:  "-0.03em",
        tight:    "-0.015em",
        normal:   "0em",
        wide:     "0.05em",
        wider:    "0.08em",
        widest:   "0.15em",         /* labels, tags, CTA buttons */
        "ultra":  "0.25em",         /* editorial headers */
      },

      /* ============================================================
         SPACING — generous whitespace is the brand
         ============================================================ */
      spacing: {
        "18":  "4.5rem",
        "22":  "5.5rem",
        "26":  "6.5rem",
        "30":  "7.5rem",
        "34":  "8.5rem",
        "38":  "9.5rem",
        "42":  "10.5rem",
        "50":  "12.5rem",
        "54":  "13.5rem",
        "58":  "14.5rem",
        "62":  "15.5rem",
        "66":  "16.5rem",
        "70":  "17.5rem",
        "88":  "22rem",
        "100": "25rem",
        "112": "28rem",
        "128": "32rem",
      },

      /* ============================================================
         BOX SHADOW — minimal, via CSS variables
         Dark mode values auto-applied in globals.css :root / .dark
         ============================================================ */
      boxShadow: {
        none: "none",
        xs:   "var(--shadow-xs)",
        sm:   "var(--shadow-sm)",
        md:   "var(--shadow-md)",
        lg:   "var(--shadow-lg)",
        xl:   "var(--shadow-xl)",
      },

      /* ============================================================
         BORDER RADIUS — sharp (fashion default)
         ============================================================ */
      borderRadius: {
        none: "0px",
        sm:   "2px",
        DEFAULT: "var(--radius)",   /* 0px */
        md:   "4px",
        lg:   "6px",
        full: "9999px",             /* only for pill badges */
      },

      /* ============================================================
         ANIMATION
         ============================================================ */
      transitionDuration: {
        "150": "150ms",
        "200": "200ms",
        "300": "300ms",
        "350": "350ms",
        "380": "380ms",
        "400": "400ms",
        "420": "420ms",
        "450": "450ms",
        "500": "500ms",
        "600": "600ms",
        "700": "700ms",
        "800": "800ms",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-quart": "cubic-bezier(0.25, 1, 0.5, 1)",
        "in-out-quart": "cubic-bezier(0.76, 0, 0.24, 1)",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%":   { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%":   { opacity: "0", transform: "translateY(-12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%":   { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          "0%":   { opacity: "0", transform: "scale(0.97)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
      },
      animation: {
        "fade-in":        "fadeIn 300ms ease-out forwards",
        "slide-up":       "slideUp 400ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-down":     "slideDown 400ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-in-right": "slideInRight 350ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "scale-in":       "scaleIn 300ms cubic-bezier(0.16, 1, 0.3, 1) forwards",
      },

      /* ============================================================
         ASPECT RATIOS — product images
         ============================================================ */
      aspectRatio: {
        "product":   "3 / 4",    /* portrait — standard fashion */
        "product-sq": "1 / 1",   /* square */
        "banner":    "16 / 5",   /* hero banner */
        "editorial": "4 / 5",    /* editorial cards */
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
  ],
};

export default config;
