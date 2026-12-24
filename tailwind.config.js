/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./services/**/*.html",
    "./products/**/*.html",
    "./legal/**/*.html",
    "./headerFooter.js",
    "./global.js",
    "./animations.js",
    "./generate_blogs.js",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: '#0A0C12',
        'obsidian-card': '#121622',
        'obsidian-muted': '#1A2030',
        ivory: '#FAF8F5',
        ink: '#0B0F19',
        cobalt: '#2563EB',
        coral: '#FF4D2E',
        'accent-blue': '#2563EB',
        'accent-cyan': '#00D2FF',
        'accent-purple': '#6366F1',
        'brand-navy': '#0A0C12',
        'brand-royal': '#2563EB',
        'brand-sky': '#FF4D2E',
        'brand-cyan': '#00D2FF',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        serif: ['DM Serif Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        ink: '4px 4px 0 #0A0C12',
        coral: '0 14px 36px rgba(255, 77, 46, 0.28)',
      },
    },
  },
  plugins: [],
};
