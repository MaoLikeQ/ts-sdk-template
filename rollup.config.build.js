import os from "os";
// 使用babel插件 对语法进行降级
import babel from "@rollup/plugin-babel";
// Rollup 中处理ts文件的插件，将ts转成js
import typescript from "rollup-plugin-typescript2";
// 处理将ts声明文件
import { dts } from "rollup-plugin-dts";
// 处理CommonJS模块，并将其转换为ES6模块。
import commonjs from "@rollup/plugin-commonjs";
// 将json文件转为js对象
import json from "@rollup/plugin-json";
// 生成源映射文件，方便调试
import sourceMaps from "rollup-plugin-sourcemaps";
// 解析node模块插件
import resolve from "@rollup/plugin-node-resolve";
// 压缩代码
import terser from "@rollup/plugin-terser";
// 替换代码中的变量
import replace from "@rollup/plugin-replace";
// 删除文件
import del from "rollup-plugin-delete";
// 复制文件
import copy from "rollup-plugin-copy";
// 解析路径
import alias from "@rollup/plugin-alias";
import pkg from "./package.json" assert { type: "json" };
import path from "path";
import { getEnvConfig } from "./build/rollup-tool";

export default [
  {
    //打包入口文件
    input: "./src/index.ts",
    //打包出口文件
    output: [
      {
        // Node环境下使用
        file: pkg.main,
        format: "cjs",
        name: pkg.name,
        sourcemap: true,
      },
      {
        // 浏览器环境使用
        file: pkg.module,
        format: "esm",
        name: pkg.name,
        sourcemap: true,
      },
      {
        // 通用环境使用
        file: pkg.jsdelivr,
        format: "umd",
        name: pkg.name,
        sourcemap: false,
      },
    ],
    plugins: [
      alias({
        entries: {
          "@": path.resolve(__dirname, "src"),
        },
      }),
      del({
        targets: ["dist/lib", "dist/index.d.ts"],
      }),
      copy({
        targets: [
          {
            src: "public/*",
            dest: "dist",
          },
          {
            src: "package.json",
            dest: "dist",
            transform: (contents) => {
              const json = JSON.parse(contents.toString());
              delete json.scripts;
              delete json.devDependencies;

              const fields = ["main", "module", "unpkg", "jsdelivr", "types"];
              fields.forEach((field) => {
                if (json[field]) {
                  json[field] = json[field].replace("dist/", "");
                }
              });
              return JSON.stringify(json, null, 2);
            },
          },
          {
            src: "README.md",
            dest: "dist",
          },
        ],
      }),
      json(),
      resolve(),
      typescript({
        tsconfig: path.resolve(__dirname, "./tsconfig.json"),
        useTsconfigDeclarationDir: true,
      }),
      replace({
        ...getEnvConfig(),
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
        compress: {
          drop_console: true, // 移除console
        },
      }),
    ],
  },
  {
    input: "dist/src/index.d.ts",
    output: [
      {
        file: pkg.types,
        format: "es",
      },
    ],
    plugins: [
      dts(),
      // 删除目标指定文件
      del({
        targets: ["dist/src"],
        hook: "buildEnd",
      }),
    ],
  },
];
