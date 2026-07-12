/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#ffffff',
        foreground: '#0f172a',
        card: '#f8fafc',
        'card-foreground': '#0f172a',
        popover: '#ffffff',
        'popover-foreground': '#0f172a',
        primary: '#0052a3',
        'primary-foreground': '#ffffff',
        secondary: '#f1f5f9',
        'secondary-foreground': '#0f172a',
        muted: '#cbd5e1',
        'muted-foreground': '#334155',
        accent: '#0284c7',
        'accent-foreground': '#ffffff',
        destructive: '#dc2626',
        border: '#e2e8f0',
        input: '#e2e8f0',
        ring: '#0052a3',
      },
    },
  },
  plugins: [],
}
