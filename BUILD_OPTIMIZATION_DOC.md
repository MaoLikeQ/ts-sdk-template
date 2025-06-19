# 项目构建优化技术文档

**文档版本**: v1.1 (2025-06-19T03:42:15)
**制定者**: Gemini AI Assistant
**包管理器**: `pnpm`

---

## 📚 1. 概述

本文档记录了针对 `ts-sdk-template` 项目进行的一系列构建流程优化，旨在提升项目的现代化水平、稳定性与可维护性。所有优化均围绕项目的构建工具链展开，不涉及核心业务逻辑 (`src` 目录) 的变更。

**本项目使用 `pnpm` 作为包管理器**。

## 🛠️ 2. 优化详情

### 2.1 包管理器升级 (Package Manager Upgrade)

- **💥 问题 (Problem)**:
  项目最初使用 `npm` 作为包管理器。虽然 `npm` 是标准选择，但 `pnpm` 在安装速度、磁盘空间利用率和依赖管理严格性方面提供了显著的优势。

- **✅ 解决方案 (Solution)**:
  我们将项目的包管理器从 `npm` 切换到了 `pnpm`。这涉及到删除旧的 `package-lock.json` 和 `node_modules`，然后使用 `pnpm install` 重新安装依赖并生成 `pnpm-lock.yaml` 文件。

- **🎁 收益 (Benefit)**:
  1.  **更快的安装速度**: `pnpm` 使用全局内容寻址存储来缓存依赖，并通过硬链接的方式复用它们，极大地提升了安装和更新依赖的速度。
  2.  **更高的磁盘空间效率**: 多个项目可以共享同一版本的依赖，而不会在磁盘上产生多份副本。
  3.  **更严格的依赖管理**: `pnpm` 创建的非扁平化 `node_modules` 结构可以防止代码访问到未在 `package.json` 中明确声明的"幽灵依赖"，使项目依赖关系更加清晰和可靠。

### 2.2 核心构建依赖现代化 (Dependency Modernization)

- **💥 问题 (Problem)**:
  项目使用了若干已弃用或旧版的 Rollup 插件，包括 `rollup-plugin-commonjs`, `rollup-plugin-json`, 和 `rollup-plugin-node-resolve`。这些旧插件可能存在已知的 bug，且不再获得社区的积极维护，长此以往会影响构建的稳定性和兼容性。

- **✅ 解决方案 (Solution)**:
  我们将这些旧插件卸载，并替换为 Rollup 官方推荐的现代版本：`@rollup/plugin-commonjs`, `@rollup/plugin-json`, `@rollup/plugin-node-resolve`。

- **🎁 收益 (Benefit)**:
  1.  **提升稳定性与兼容性**: 使用官方维护的最新插件，减少了遇到未知问题的风险。
  2.  **获得持续支持**: 确保能跟上 Rollup 生态系统的发展，获得未来的功能更新和安全修复。
  3.  **简化配置**: 新版插件通常拥有更智能的默认配置，为未来进一步简化 Rollup 配置文件打下基础。

### 2.3 开发环境标准化 (Environment Standardization)

- **💥 问题 (Problem)**:
  在更新依赖后，构建过程出现语法错误 (`SyntaxError: Unexpected token '??='`)。经排查，这是由于本地开发环境的 Node.js 版本过低，无法兼容新版 Rollup (v4+) 所需的现代 JavaScript 语法。更深层次的问题是，项目本身没有声明其所依赖的 Node.js 版本，导致新协作者可能会遇到同样的环境问题。

- **✅ 解决方案 (Solution)**:
  我们在 `package.json` 文件中添加了 `engines` 字段，明确要求项目的运行环境为 Node.js v18.0.0 或更高版本。

  ```json:package.json
  "engines": {
    "node": ">=18.0.0"
  }
  ```

- **🎁 收益 (Benefit)**:
  1.  **明确环境要求**: 为所有当前和未来的开发者提供了清晰、统一的环境设置指引。
  2.  **防止环境不匹配错误**: `npm` 在安装依赖时会检查此字段并发出警告，如果配置了 `.npmrc`，甚至可以强制中止安装，从源头上杜绝了因环境版本不匹配导致的构建失败。
  3.  **提升协作效率**: 减少了"在我的机器上是好的"这类问题的发生概率。

## 📋 3. 构建技术详解

### 3.1 构建工具 (devDependencies)

以下是本项目构建流程中使用的核心技术和工具列表：

- **`rollup`**: 核心打包工具。它将我们的 TypeScript 源代码 (`src` 目录) 编译和打包成不同格式 (CJS, ESM, UMD) 的 JavaScript 文件，以便在不同环境（Node.js, 浏览器）中使用。

- **`typescript`**: 项目的主要编程语言。`tsc` 编译器负责类型检查和将 TypeScript (`.ts`) 转换为 JavaScript (`.js`)。

- **`@babel/*`**: Babel 是一个 JavaScript 编译器，主要用于将现代的 JavaScript 语法（ES6+）转换为向后兼容的版本，以确保代码能在旧版浏览器（如配置中的 IE 11）上运行。

- **`rollup-plugin-typescript2`**: 一个功能强大的 Rollup 插件，它将 TypeScript 的编译过程无缝集成到 Rollup 的打包流程中，并能很好地处理类型声明文件 (`.d.ts`) 的生成。

- **`@rollup/plugin-node-resolve`**: 告诉 Rollup 如何查找并打包 `node_modules` 文件夹中的第三方库（例如 `tslib`）。

- **`@rollup/plugin-commonjs`**: 将使用 CommonJS 模块规范（在 Node.js 中很常见）的第三方库转换为 ES6 模块，以便 Rollup 可以处理它们。

- **`@rollup/plugin-terser`**: 在生产构建中，用于压缩（最小化）打包后的 JavaScript 代码，移除空格、注释等，减小文件体积，提升加载速度。

- **`rollup-plugin-dts`**: 专门用于将由 TypeScript 生成的多个零散的类型声明文件 (`.d.ts`) 打包成一个单一、干净的入口声明文件，方便库的使用者获得准确的类型提示。

- **`rollup-plugin-serve`**: 在开发模式下，启动一个本地 Web 服务器，方便我们在浏览器中实时预览和调试页面 (`public/index.html`)。

- **`rollup-plugin-delete`**: 一个辅助插件，用于在构建开始或结束时删除指定的文件或文件夹，以保持构建目录的清洁。

- **`@rollup/plugin-alias`**: 设置路径别名，例如让我们可以在代码中使用 `@/` 来代替相对路径 `src/`，使代码更整洁。

- **`@rollup/plugin-replace`**: 在打包过程中替换代码中的特定字符串。本项目主要用它来注入环境变量。

### 3.2 package.json 中的关键打包配置

`package.json` 不仅管理依赖，还定义了项目的入口点和构建脚本。

- **`scripts`**:

  - `"dev": "pnpm dev"`: 使用 `pnpm dev` 来启动开发模式。此命令使用 `rollup.config.dev.js` 配置文件来打包代码，并且 `-w` 参数会启动一个文件监视器，当源代码发生变化时自动重新打包，配合 `rollup-plugin-serve` 可以实现实时预览。
  - `"build": "pnpm build"`: 使用 `pnpm build` 来执行生产构建。此命令先运行 `tsc` 进行类型检查，然后使用 `rollup.config.build.js` 配置文件进行最终的打包和压缩。

- **产物入口字段 (Entry Points)**:
  这些字段告诉 Node.js、打包工具（如 Webpack）或 CDN 服务如何找到我们库的不同格式的产物文件。
  - **`main`**: "主"入口点，通常指向 CommonJS (`.cjs.js`) 格式的文件，主要用于 Node.js 环境 (`require()`)。
  - **`module`**: 指向 ES Module (`.esm.js`) 格式的文件，现代打包工具会优先使用此入口，因为它支持 `tree-shaking`，可以有效减小最终应用的体积。
  - **`types`**: 指向库的类型声明文件 (`.d.ts`)，为 TypeScript 用户提供代码提示和类型安全。
  - **`unpkg` / `jsdelivr`**: 指向 UMD (`.umd.js`) 格式的文件，这种格式的库可以直接通过 `<script>` 标签在浏览器中引用，主要供 CDN 服务（如 unpkg 和 jsdelivr）使用。

## 📂 4. 总结

通过以上优化，项目的构建系统变得更加稳健、现代化，并且为团队协作提供了明确的环境规范，为后续更深入的流程优化（如简化构建配置）打下了坚实的基础。
