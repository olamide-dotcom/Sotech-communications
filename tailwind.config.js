export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#050505",
        graphite: "#171717",
        mist: "#f5f7fb",
        frost: "#eaf3ff",
        signal: "#2f80ed",
      },
      boxShadow: {
        premium: "0 28px 70px rgba(0,0,0,.14)",
        soft: "0 18px 45px rgba(15,23,42,.08)",
      },
      backgroundImage: {
        "premium-radial": "radial-gradient(circle at 20% 10%, rgba(47,128,237,.18), transparent 28%), linear-gradient(135deg, #050505 0%, #1d1f24 48%, #f5f7fb 100%)",
      },
    },
  },
  plugins: [],
};
