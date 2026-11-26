/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        'xs': '420px',
        '3xl': '1920px',
        '4xl': '2560px',
        '5xl': '3440px',
        '6xl': '3840px',
      },
      colors: {
        apple: {
          bg: '#0A0A0A',
          card: '#161618',
          cardHover: '#1C1C1F',
          dock: '#1C1C1E',
          muted: '#86868B',
          lightMuted: '#A1A1A6',
          border: 'rgba(255, 255, 255, 0.08)',
          borderHover: 'rgba(255, 255, 255, 0.16)',
          pillBg: 'rgba(255, 255, 255, 0.06)',
          accentBlue: '#2997FF',
          accentGreen: '#30D158',
          accentOrange: '#FF9F0A',
          accentPurple: '#BF5AF2',
        },
        google: {
          blue: '#4285F4',
          red: '#EA4335',
          yellow: '#FBBC05',
          green: '#34A853',
          darkBlue: '#1A73E8',
          darkRed: '#D93025',
          darkYellow: '#F9AB00',
          darkGreen: '#188038',
          grayBg: '#F8F9FA',
          subtleBorder: '#DADCE0',
          darkBg: '#202124',
          darkCard: '#303134',
          darkBorder: '#5F6368',
        }
      },
      borderRadius: {
        'apple-card': '28px',
        'apple-dock': '9999px',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"SF Pro Text"', 'Inter', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sf: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', '"SF Pro Text"', 'Inter', 'sans-serif'],
        doodle: ['"Comic Sans MS"', '"Chalkboard SE"', '"Caveat"', 'cursive', 'sans-serif'],
        mono: ['"SF Mono"', '"JetBrains Mono"', '"Fira Code"', 'monospace'],
      },
      keyframes: {
        floatCard: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: '0.4', filter: 'blur(20px)' },
          '50%': { opacity: '0.8', filter: 'blur(30px)' },
        },
        packetFlow: {
          '0%': { transform: 'translateX(0) scale(0.8)', opacity: '0' },
          '30%': { opacity: '1' },
          '70%': { opacity: '1' },
          '100%': { transform: 'translateX(140px) scale(0.8)', opacity: '0' },
        },
        radarScan: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        }
      },
      animation: {
        'float-card': 'floatCard 4s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'packet-flow': 'packetFlow 1.8s infinite cubic-bezier(0.4, 0, 0.2, 1)',
        'radar-scan': 'radarScan 4s linear infinite',
      }
    },
  },
  plugins: [],
}
