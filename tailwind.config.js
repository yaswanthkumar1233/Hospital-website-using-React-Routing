/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
    theme: {
        extend: {
            colors: {
                primary: "#4285F4", // Google Blue
                accent: "#34A853",  // Google Green
                highlight: "#FBBC05", // Google Yellow
                passion: "#EA4335", // Google Red
                neutral: "#F1F3F4",
                surface: "#ffffff",
                dark: "#202124",
            },
            fontFamily: {
                sans: ['"Inter"', '"Roboto"', "ui-sans-serif", "system-ui"],
            },
            backgroundImage: {
                "hero-gradient":
                    "linear-gradient(135deg, rgba(66,133,244,0.15), rgba(52,168,83,0.15))",
                "card-glass":
                    "linear-gradient(145deg, rgba(255,255,255,0.7), rgba(255,255,255,0.4))",
            },
            boxShadow: {
                glass: "0 8px 32px rgba(31,38,135,0.1)",
                elevate: "0 12px 48px rgba(0,0,0,0.1)",
                glow: "0 0 25px rgba(66,133,244,0.35)",
