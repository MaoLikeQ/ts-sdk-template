import os from "os";
// 使用babel插件 对语法进行降级
import babel from "@rollup/plugin-babel";
// Rollup 中处理ts文件的插件，将ts转成js
import typescript from "rollup-plugin-typescript2";
// 处理CommonJS模块，并将其转换为ES6模块。
import commonjs from "rollup-plugin-commonjs";
// 将json文件转为js对象
import json from "rollup-plugin-json";
// 生成源映射文件，方便调试
import sourceMaps from "rollup-plugin-sourcemaps";
// 解析node模块插件
import resolve from "rollup-plugin-node-resolve";
// 压缩代码
import terser from "@rollup/plugin-terser";
// 服务器插件，用于开启本地服务器
import serve from "rollup-plugin-serve";
import pkg from "./package.json" assert { type: "json" };
// 替换代码中的变量
import replace from "@rollup/plugin-replace";
// 解析路径
import alias from "@rollup/plugin-alias";
import fs from "fs";
// 配置环境变量
// dotenv.config({ path: ".env.development" });
var envConfig = {};
(() => {
  // 读取env并配置
  // 读取开发环境配置文件
  const devFileContent = fs.readFileSync(".env.development", "utf-8");
  if (!devFileContent) return;
  devFileContent.split("\n").forEach((item) => {
    let [key, value] = item.split("=");
    key = key.replace(/['"\s]+/g, "");
    value = value.replace(/['"\s]+/g, "");
    envConfig["process.env." + key] = JSON.stringify(value);
  });
})();
const profix = "dist/";
export default {
  //打包入口文件
  input: "./src/index.ts",
  //打包出口文件
  output: [
    {
      // 通用环境使用
      file: profix + pkg.unpkg,
      format: "umd",
      name: pkg.name,
      sourcemap: true,
      // global: {
      //   window: "window",
      // },
    },
    {
      // 浏览器环境使用
      file: profix + pkg.module,
      format: "es",
      sourcemap: true,
    },
  ],
  plugins: [
    alias({
      entries: {
        "@": path.resolve(__dirname, "src"),
      },
    }),
    json(),
    resolve(),
    typescript({ useTsconfigDeclarationDir: true }),
    replace({
      ...envConfig,
      preventAssignment: true,
    }),
    commonjs(),
    // 语法降级,不要更换执行顺序,可能会导致打包失败
    babel({
      babelHelpers: "bundled",
      presets: [
        ["@babel/preset-env", { targets: { ie: "11" }, modules: false }],
      ],
      plugins: [
        "@babel/plugin-proposal-class-properties",
        "@babel/plugin-proposal-private-methods",
      ],
    }),
    sourceMaps(),
    terser({
      maxWorkers: os.cpus.length || 4,
    }),
    serve({
      open: true,
      // port: 3000,
      openPage: "/public/index.html",
    }),
  ],
};
