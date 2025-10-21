import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  // @ts-ignore - DaisyUI config extension
  daisyui: {
    themes: ["light", "dark", "cupcake"],
  },
};

export default config;
