export default {
  content: [
    "./index.html",
    "./src/app/**/*.{js,jsx}",
    "./src/components/common/**/*.{js,jsx}",
    "./src/components/forms/**/*.{js,jsx}",
    "./src/components/layout/**/*.{js,jsx}",
    "./src/components/UI.jsx",
    "./src/context/**/*.{js,jsx}",
    "./src/hooks/**/*.{js,jsx}",
    "./src/pages/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "Arial", "sans-serif"],
        display: ["Arial Narrow", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
