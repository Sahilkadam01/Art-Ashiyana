/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./views/**/*.ejs",
        "./public/**/*.js",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ["DM Sans", "sans-serif"],
                serif: ["Cormorant Garamond", "serif"],
            },
            colors: {
                gallery: {
                    background: "#080808",
                    dark: "#FFFFFF",
                    muted: "#999999",
                    yellow: "#E8C547",
                    surface: "#151515",
                },
            },
        },
    },
    plugins: [],
};