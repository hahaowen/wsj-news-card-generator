/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // WSJ 风格颜色
      colors: {
        wsj: {
          'dark': '#1a1a1a',
          'gray': '#333333',
          'light-gray': '#666666',
          'gold': '#c4a052',
          'gold-light': '#d4b978',
          'gold-dark': '#a68b3d',
          'paper': '#f5f5f0',
          'cream': '#faf8f5',
        }
      },
      // 衬线字体
      fontFamily: {
        'serif': ['Playfair Display', 'Merriweather', 'Georgia', 'serif'],
        'serif-alt': ['Merriweather', 'Playfair Display', 'serif'],
      },
      // 扩展阴影效果
      boxShadow: {
        'wsj': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'wsj-md': '0 4px 16px rgba(0, 0, 0, 0.1)',
        'wsj-lg': '0 8px 32px rgba(0, 0, 0, 0.12)',
        'card': '0 1px 3px rgba(0, 0, 0, 0.04), 0 4px 12px rgba(0, 0, 0, 0.06)',
      },
    },
  },
  plugins: [],
}
