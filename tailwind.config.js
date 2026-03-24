/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/react-tailwindcss-datepicker/dist/index.esm.js"
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkMode: `var(--darkMode)`,
        bgColor: `var(--bgColor)`,
        textColor: `var(--textColor)`,
        textWhiteColor: `var(--textWhiteColor)`,
        textRvWhiteColor: `var(--textRvWhiteColor)`,
        primary: `var(--primary)`,
        secondary: `var(--secondary)`,
        third: `var(--third)`,
        input: `var(--input)`,
        input_hover: `var(--input-hover)`,
        border: `var(--border)`,
        cardBg: `var(--cardBg)`,
        cardHoverBg: `var(--cardHoverBg)`,
        selectBtnBg: `var(--selectBtnBg)`,
        selectBlackBtnBg: `var(--selectBlackBtnBg)`,
        yesBg: `var(--yesBg)`,
        yesHoverBg: `var(--yesHoverBg)`,
        yesBtnText: `var(--yesBtnText)`,
        noBg: `var(--noBg)`,
        noHoverBg: `var(--noHoverBg)`,
        noBtnText: `var(--noBtnText)`,

        btnColor: `var(--btnColor)`,
        btnHoverColor: `var(--btnHoverColor)`,
        selBtnHoverColor: `var(--selBtnHoverColor)`,
        selBtnHoverTextColor: `var(--selBtnHoverTextColor)`,

        searchHover: `var(--searchHover)`,

        footerBg: `var(--footerBg)`

      },
      fontFamily: {
        sans: [
          'ui-sans-serif',
          'system-ui',
          'sans-serif',
          'Apple Color Emoji',
          'Segoe UI Emoji',
          'Segoe UI Symbol',
          'Noto Color Emoji'
        ]
      },
      keyframes: {
        fadeInLeft: {
          '0%': {
            opacity: '0',
            transform: 'translateX(-300px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
        },
        fadeOutLeft: {
          '0%': {
            opacity: '1',
            transform: 'translateX(0)',
          },
          '100%': {
            opacity: '0',
            transform: 'translateX(-300px)',
          },
        },
        fadeInRight: {
          '0%': {
            opacity: '0',
            transform: 'translateX(300px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateX(0px)',
          },
        },
      },
      animation: {
        fadeInLeft: 'fadeInLeft 0.5s ease-in-out',
        fadeOutLeft: 'fadeOutLeft 0.5s ease-in-out',
        fadeInRight: 'fadeInRight 0.5s ease-in-out',
      }
    },
  },
  plugins: [],
};
