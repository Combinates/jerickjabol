import type { Config } from "tailwindcss";

// Every colour is a CSS variable (see globals.css) so twilight and morning themes share one system.
const token = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night: token("night"),
        dusk: token("dusk"),
        glass: token("glass"),
        fg: token("fg"),
        dim: token("dim"),
        bloom: token("bloom"),
        spirit: token("spirit"),
        line: token("line"),
        onbloom: token("on-bloom"),
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
