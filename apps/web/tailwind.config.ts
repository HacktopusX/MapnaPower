import type { Config } from "tailwindcss";
import mapnaPreset from "@mapna/config/tailwind";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx}",
  ],
  presets: [mapnaPreset],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
