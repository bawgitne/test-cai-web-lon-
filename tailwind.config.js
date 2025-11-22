/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                // Dùng CSS variables để theme có thể đổi động
                "primary": "var(--color-primary)",
                "background-light": "var(--color-bg-light)",
                "background-dark": "var(--color-bg-dark)",
                "card-dark": "var(--color-card-dark)",
                // Social colors không đổi theo theme
                "social-spotify": "#1DB954",
                "social-soundcloud": "#ff5500",
                "social-youtube": "#FF0000",
                "accent-purple": "#8d22e7",
                "accent-blue": "#2d99e6",
                "accent-red": "#fa243c",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "1rem",
                "lg": "2rem",
                "xl": "3rem",
                "full": "9999px"
            },
        },
        demo: {
            colors: {
                "primary": "#e67939ff",
                "background-light": "#f6f8f7",
                "background-dark": "#221410ff",
                "card-dark": "#2e1e1aff",
                "social-spotify": "#1DB954",
                "social-soundcloud": "#ff5500",
                "social-youtube": "#FF0000",
                "accent-purple": "#8d22e7",
                "accent-blue": "#2d99e6",
                "accent-red": "#fa243c",
            },
            fontFamily: {
                "display": ["Inter", "sans-serif"]
            },
            borderRadius: {
                "DEFAULT": "1rem",
                "lg": "2rem",
                "xl": "3rem",
                "full": "9999px"
            },
        },
    },
    plugins: [],
}
