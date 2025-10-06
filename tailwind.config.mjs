/**@type {import('tailwindcss').Config} */

import lineClamp from "@tailwindcss/line-clamp";

export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}"
    ],
    theme: {
        extend: {
            fontFamily: {
            comic: ['"Comic Sans MS"', 'cursive'],
            },

            perspective: {
                '500': '500px',
                '1000': '1000px',
            },
        },
    },
    plugins: [lineClamp, 
        function ({ addUtilities }) {
            const newUtilities = {
            ".perspective-250": {perspective: "250px"},
            ".perspective-500": { perspective: "500px" },
            ".perspective-1000": { perspective: "1000px" },
            };
            addUtilities(newUtilities);
        },
    ],
}