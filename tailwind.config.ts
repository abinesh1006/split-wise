import { Config } from 'tailwindcss';
import scrollbarHide from 'tailwind-scrollbar-hide'

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#f97316', // orange-500
          dark: '#ea580c',    // orange-600
        },
        'primary-mainbody-whitecolor' : "hsl(360 100% 100%)",

        'primary-mainbody-bluecolor': "hsl(218, 28%, 13%)",
        'primary-hero-bluecolor':  "hsl(222, 26%, 15%)",
        'primary-testimonial-bluecolor':  "hsl(219, 30%, 18%)",
        "secondary-cyangradient": "hsl(176, 68%, 64%)",
        "secondary-bluegradient": "hsl(198, 60%, 50%)",
        "error": "hsl(0, 100%, 63%)",
        "white": "hsl(0, 0%, 100%)",
      },
      backgroundImage: {
        'desktop-background': "url('/src/assets/BackgroundCurveDesktop.svg')",
        'mobile-background': "url('/src/assets/BackgroundCurveMobile.svg')",
      },
      fontFamily: {
        "raleway": ["Raleway", "sans-serif"],
        "opensans": ["Open Sans", "sans-serif"],
        "inter": ['Inter', 'sans-serif'],
        "ibm": ['"IBM Plex Sans"', 'sans-serif'],  
          },
    },
    screens: {
      xs: "480px",
      ss: "620px",
      sm: "768px",
      md: "1060px",
      lg: "1200px",
      xl: "1700px",
    },
  },
   plugins: [scrollbarHide]
};

export default config;
