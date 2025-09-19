/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "linear-bg": "linear-gradient(90deg, #AF7D44 56.6%, #E3E3E3 248.14%)",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      screens: {
        xs: "440px",
        customeXs: "500",
        customeLg: "1150px",
        customeSm: "600px",
      },

      fontWeight: {
        custom: "500",
        customNormal: "400",
        customeLight: "300",
      },
    },
  },
  plugins: [],
};
