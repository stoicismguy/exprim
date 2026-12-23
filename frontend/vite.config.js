import tailwind from "@tailwindcss/vite";
export default {
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
  esbuild: { jsx: "automatic" },
  plugins: [tailwind()],
  server: { proxy: { "/api": "http://127.0.0.1:8000" } },
};
