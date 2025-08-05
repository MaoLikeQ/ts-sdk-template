import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import dts from "vite-plugin-dts";
import { visualizer } from "rollup-plugin-visualizer"; // 导入 visualizer
import path from "path";

export default defineConfig({
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  plugins: [
    react(),
    dts({ insertTypesEntry: true }),
    visualizer({ 
      filename: "stats.html",
    }), 
  ],
  build: {
    reportCompressedSize: false, // 不再报告 gzip 压缩大小
    cssCodeSplit: false,
    lib: {
      entry: path.resolve(__dirname, "src/main.tsx"),
      name: "TsSdkDemo",
      fileName: (format) => `lib/index.${format}.js`,
      formats: ["es", "umd", "cjs"],
      cssFileName: "css/index.css",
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
    fs: {
      allow: ["./", "./dist"]
    }
  },
});
