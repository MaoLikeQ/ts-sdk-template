# 🧪 测试环境配置与指南

本文档旨在全面说明本项目所使用的测试技术栈、相关配置、以及如何编写和运行测试。

## 🛠️ 测试技术栈概览

为了确保 SDK 的质量，特别是其中涉及 DOM 渲染和交互的部分，我们选择了一套现代化且高效的测试组合：

- **[Jest](https://jestjs.io/)**: 一个功能全面的 JavaScript 测试框架。它扮演着"测试运行器 (Test Runner)"的角色，负责发现测试文件、执行测试、收集测试结果并生成报告。

- **[JSDOM](https://github.com/jsdom/jsdom)**: 一个在 Node.js 环境中对浏览器标准 Web API 的纯 JavaScript 实现。Jest 通过 `jest-environment-jsdom` 使用它来模拟一个浏览器环境，让我们可以测试 DOM 相关的代码，而无需启动一个真实的浏览器，极大地提升了测试速度。

- **[ts-jest](https://kulshekhar.github.io/ts-jest/)**: Jest 的一个 TypeScript 预处理器。它使得 Jest 能够直接理解和执行用 TypeScript 编写的测试代码和源文件。

- **[Testing Library](https://testing-library.com/)**: 一套用于测试 UI 组件的工具库，我们主要使用它的以下两个部分：
  - `@testing-library/dom`: 提供了查询和交互 DOM 元素的工具函数。它的核心理念是"从用户的角度进行测试"，鼓励我们编写更关注功能而非实现细节的、更健壮的测试用例。
  - `@testing-library/jest-dom`: 为 Jest 提供了许多人性化的自定义断言，例如 `toBeInTheDocument()`、`toHaveClass()` 等，让我们的断言代码更具可读性。

## 🚀 如何运行测试

在项目根目录下，执行以下命令即可启动所有测试：

```bash
pnpm test
```

Jest 会自动查找 `tests` 目录下所有以 `.test.ts` 或 `.spec.ts` 结尾的文件并执行它们。

## ✍️ 如何编写测试

我们推荐遵循 **"Arrange-Act-Assert" (3A)** 模式来组织你的测试代码，这会让测试逻辑非常清晰。

- **Arrange (准备)**: 设置测试所需的所有前提条件，例如创建 DOM 容器、准备测试数据等。
- **Act (操作)**: 执行你想要测试的具体函数或代码逻辑。
- **Assert (断言)**: 验证操作的结果是否符合预期。

可以参考 `tests/index.test.ts` 中的示例：

```typescript
describe("DOM 渲染测试", () => {
  it("应该能将欢迎消息渲染到容器中", () => {
    // 1. 准备阶段 (Arrange)
    const container = document.createElement("div");
    document.body.appendChild(container);

    // 2. 操作阶段 (Act)
    renderWelcomeMessage(container); // 假设这是你要测试的函数

    // 3. 断言阶段 (Assert)
    // 使用 Testing Library 进行断言
    expect(screen.getByText("Hello World")).toBeInTheDocument();
  });
});
```

---

## ⚙️ 核心配置文件解析

### `tsconfig.json` 的变更

在引入 Jest 进行 TypeScript 项目测试时，我们需要调整 `tsconfig.json` 中的 `compilerOptions` 以确保测试框架能在 Node.js 环境下正确、高效地运行。这些配置主要服务于 `pnpm test` 命令，与项目最终构建输出 (`pnpm build`) 的配置是解耦的。

#### 1. `module`: `ESNext` -> `commonjs`

- **变更**: `"module": "commonjs"`
- **原因**: **为了兼容 Jest 的 Node.js 运行环境。**
  - Jest 测试是在 Node.js 环境中执行的。Node.js 的原生模块系统是 CommonJS (`require`/`module.exports`)。
  - 将 `module` 设置为 `commonjs`，`ts-jest` 会将 TypeScript 代码编译成 Node.js 可以直接理解和执行的 CommonJS 模块。
  - 这是目前社区中配置 Jest + TypeScript 最稳定、最标准的做法。

#### 2. `target`: `ES5` -> `es2016`

- **变更**: `"target": "es2016"`
- **原因**: **为了生成更现代化、更高效的代码以匹配测试运行环境。**
  - 本项目的测试环境依赖于 Node.js v18+，这是一个完全支持 `es2016` 及更高版本 JavaScript 语法的现代化环境。
  - 将编译目标提升至 `es2016`，可以避免在测试编译过程中引入不必要的 "腻子脚本 (polyfills)"。

### 关键结论

- 对 `tsconfig.json` 的这些修改是**专为测试环境**而设定的。
- 项目的**生产构建流程 (`pnpm build`)** 使用 `rollup.config.build.js` 中的配置，它会独立于 `tsconfig.json` 的这些设置为最终的 SDK 文件确保浏览器兼容性。
- 这种分离确保了**测试环境的高效稳定**和**生产环境的广泛兼容**。
