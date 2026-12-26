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
        obsidian: '#060B18',
        'obsidian-card': '#0D1529',
        'obsidian-muted': '#162038',
        ivory: '#F6F9FE',
        ink: '#07132C',
        cobalt: '#0052CC',
        coral: '#0052CC',
        'accent-blue': '#0052CC',
        'accent-cyan': '#00C8FF',
        'accent-purple': '#3B82F6',
        'brand-navy': '#061433',
        'brand-royal': '#0052CC',
        'brand-sky': '#0098EB',
        'brand-cyan': '#00C8FF',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
        serif: ['DM Serif Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        ink: '4px 4px 0 #061433',
        coral: '0 14px 36px rgba(0, 82, 204, 0.28)',
      },
    },
  },
  plugins: [],
};
