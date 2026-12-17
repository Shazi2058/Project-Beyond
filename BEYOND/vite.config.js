import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const moduleId = id.replace(/\\/g, "/")

          if (moduleId.includes("/node_modules/three/")) {
            return "three-vendor"
          }
          if (
            moduleId.includes("/node_modules/@react-three/") ||
            moduleId.includes("/node_modules/three-stdlib/")
          ) {
            return "react-three-vendor"
          }
          if (
            moduleId.includes("/node_modules/react/") ||
            moduleId.includes("/node_modules/react-dom/") ||
            moduleId.includes("/node_modules/scheduler/")
          ) {
            return "react-vendor"
          }
        },
      },
    },
  },
})
