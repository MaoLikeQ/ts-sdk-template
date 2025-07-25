import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import dts from "vite-plugin-dts";
import path from "path";

export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  plugins: [react(), dts({ insertTypesEntry: true })],
  build: {
    reportCompressedSize: false, // 不再报告 gzip 压缩大小
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "TsSdkDemo",
      fileName: (format) => `lib/index.${format}.js`,
      formats: ["es", "umd", "cjs"],
    },
    rollupOptions: {
      // external: ["react", "react-dom"], // 移除，将 React 和 ReactDOM 打包进 SDK
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
  server: {
    open: "/index.html",
    fs: {
      allow: ["./", "./dist"]
    }
  },
});
