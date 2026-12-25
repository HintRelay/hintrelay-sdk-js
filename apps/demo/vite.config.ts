import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { tsconfigPaths: true },
  server: {
    proxy: {
      "^/config[.]json$": {
        target: "https://hintrelay-react-demo-799195012239.europe-west4.run.app",
        changeOrigin: true,
      },
    },
  },
})
