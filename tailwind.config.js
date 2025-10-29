// /** @type {import('tailwindcss').Config} */
// module.exports = {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,jsx}"
//   ],
//   theme: {
//     extend: {
//       colors: {
//         primary: "#4F46E5",
//         accent: "#06B6D4",
//         bg: "#F8FAFC",
//         text: "#0F172A"
//       },
//       fontFamily: {
//         display: ["Montserrat", "Inter", "sans-serif"],
//         body: ["Inter", "sans-serif"]
//       }
//     }
//   },
//   plugins: []
// };


// tailwind.config.js

export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",   // bleu principal
        secondary: "#1e3a8a", // bleu foncé
        accent: "#facc15",    // jaune doux
      },
      fontFamily: {
        sans: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
};
