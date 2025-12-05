// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Premium palette: Deep charcoal, muted amber, sophisticated slate
        'brand-dark': '#0a0a0a', // Near black
        'brand-charcoal': '#141417', // Deep grey background
        'brand-accent': '#d4af37', // Muted Gold/Amber
        'brand-accent-muted': '#a38628',
        'brand-slate': '#2d3748', // For borders/secondary elements
      },
      backgroundImage: {
        // We will simulate noise via CSS gradients for a self-contained example.
        // For best results in prod, use a transparent noise PNG overlay.
        'premium-noise': `
          linear-gradient(to bottom right, rgba(10,10,10,0.8), rgba(20,20,23,0.9)),
          radial-gradient(circle at 20% 80%, rgba(212, 175, 55, 0.15) 0%, transparent 40%),
          radial-gradient(circle at 80% 20%, rgba(45, 55, 72, 0.2) 0%, transparent 40%),
          url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E")
        `,
      },
    },
  },
  plugins: [],
};
export default config;