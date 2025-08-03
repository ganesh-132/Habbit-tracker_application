/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // Enable dark mode based on 'class'
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx-tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Light Mode Defaults
        background: '#f5f7fa',
        surface: '#ffffff',
        'text-main': '#111827',
        'text-muted': '#6b7280',
        border: '#e5e7eb',

        // Shared Colors
        primary: '#4f46e5', // Indigo
        'primary-hover': '#4338ca', // Darker Indigo for hover
        secondary: '#38bdf8', // Existing secondary, can be removed if not used
        accent: '#ec4899',   // Rose accent color
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',

        // New Logo Color
        'logo-gold': '#D4AF37', // Rich gold for the logo

        // Dark Mode Overrides
        dark: {
          background: '#1f2937', // Slate gray
          surface: '#2d3748',    // Slightly lighter slate for cards
          'text-main': '#f9fafb', // Light gray
          'text-muted': '#a3a3a3', // Muted light gray
          border: '#4a5568',     // Darker border
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Using Inter as requested
        serif: ['Playfair Display', 'serif'], // Added Playfair Display for logo
      },
      borderRadius: {
        'xl': '16px',
      },
      boxShadow: {
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'glow': '0 0 15px rgba(79, 70, 229, 0.5)', // Adjusted glow for new primary color
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        popIn: {
          '0%': { opacity: '0', transform: 'scale(0.8)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        confetti: {
          '0%': { transform: 'translateY(0) rotateZ(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(-1000px) rotateZ(720deg)', opacity: '0' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.5s ease-out forwards',
        popIn: 'popIn 0.3s ease-out forwards',
        confetti: 'confetti 3s ease-out forwards',
      },
    },
  },
  plugins: [],
}
