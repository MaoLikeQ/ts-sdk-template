# TypeScript SDK 开发模板

<div align="center">

[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.4-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.1.0-61dafb.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.0.6-646cff.svg)](https://vitejs.dev/)
[![MUI](https://img.shields.io/badge/MUI-7.2.0-007fff.svg)](https://mui.com/)
[![License](https://img.shields.io/badge/License-ISC-green.svg)](./LICENSE)

一个功能完善、开箱即用的 TypeScript SDK 开发模板，集成现代化构建工具和最佳实践。

[快速开始](#-快速开始) • [功能特性](#-功能特性) • [项目结构](#-项目结构) • [核心功能](#-核心功能) • [开发指南](#-开发指南)

</div>

---

## 📖 项目简介

本项目是一个专为 TypeScript SDK 开发设计的现代化模板，提供了完整的开发工具链和工程化配置。无论是构建 React 组件库、工具库还是可嵌入的 SDK，本模板都能为您节省大量的初始配置时间，让您专注于核心功能的开发。

### 🎯 适用场景

- 🔧 **JavaScript SDK 开发** - 提供给第三方调用的工具包
- 📦 **React 组件库** - 可复用的 UI 组件集合
- 🚀 **嵌入式 Widget** - 可嵌入到其他网站的功能模块
- 🛠️ **工具类库** - 通用的业务逻辑封装

---

## ✨ 功能特性

### 🏗️ 构建与打包

- ⚡ **Vite 构建** - 极速的开发服务器和生产构建
- 📦 **多格式输出** - 支持 ESM、UMD、CJS 三种模块格式
- 🎨 **CSS 打包** - 自动处理样式文件，统一输出
- 📊 **打包分析** - 内置 `rollup-plugin-visualizer` 可视化分析

### 🎨 UI 与样式

- 💎 **Material-UI 集成** - 基于 MUI 7.2.0，提供精美的 UI 组件
- 🎭 **主题系统** - 支持自定义主题和样式定制
- 🌈 **Emotion 样式** - CSS-in-JS 解决方案

### 🔧 开发体验

- 🛣️ **路径别名** - `@/` 指向 `src/`，简化模块导入
- 🔄 **热更新** - 开发时代码实时更新，无需手动刷新
- ✅ **类型声明** - 自动生成 `.d.ts` 类型文件
- 🎯 **装饰器支持** - 完整支持 TypeScript 装饰器语法

### 📐 代码质量

- 📝 **TypeScript** - 完整的类型系统，提升代码质量
- 💅 **Prettier** - 统一的代码格式化规范
- 🔍 **严格模式** - 启用 TypeScript 严格类型检查

### 🌐 网络请求

- 🎁 **装饰器 API** - 优雅的装饰器模式 HTTP 请求封装
- ⏱️ **超时控制** - 支持请求超时和中断
- 📊 **进度监听** - 上传/下载进度实时反馈
- 🔄 **请求取消** - 支持 AbortController 取消请求

### 🎛️ 动态渲染

- 🚀 **组件动态挂载** - 提供 `ComponentRenderer` 类实现组件动态渲染
- 🎨 **主题自动注入** - 动态组件自动应用主题
- 🧹 **自动清理** - 组件卸载时自动清理 DOM

### 💾 状态管理

- 📦 **Valtio 集成** - 基于代理的响应式状态管理
- 💾 **持久化存储** - 支持 localStorage/sessionStorage 自动持久化
- ⏱️ **防抖优化** - 持久化操作自动防抖，提升性能
- 🔄 **状态重置** - 支持一键重置到初始状态

---

## 📦 技术栈

| 技术        | 版本    | 说明                             |
| ----------- | ------- | -------------------------------- |
| TypeScript  | 5.5.4   | 类型安全的 JavaScript 超集       |
| React       | 19.1.0  | 用于构建用户界面的 JavaScript 库 |
| Vite        | 7.0.6   | 下一代前端构建工具               |
| Material-UI | 7.2.0   | React UI 组件库                  |
| Emotion     | 11.14.0 | CSS-in-JS 库                     |
| Valtio      | 2.2.0   | 基于代理的状态管理库             |
| pnpm        | latest  | 快速、节省磁盘空间的包管理器     |

---

## 🚀 快速开始

### 前提条件

确保您的开发环境满足以下要求：

- **Node.js** >= 18.0.0
- **pnpm** (推荐使用，若未安装请先执行)

```bash
npm install -g pnpm
```

### 安装依赖

```bash
# 克隆项目（或使用模板）
git clone <your-repo-url>
cd ts-sdk-template

# 安装依赖
pnpm install
```

### 开发模式

启动开发服务器，支持热更新：

```bash
pnpm dev
```

开发服务器将在 `http://localhost:5173` 启动。

### 生产构建

执行类型检查并构建生产版本：

```bash
pnpm build
```

构建产物将输出到 `dist/` 目录：

```
dist/
├── lib/
│   ├── ts-sdk-demo.es.js    # ESM 格式
│   ├── ts-sdk-demo.umd.js   # UMD 格式
│   └── ts-sdk-demo.cjs.js   # CommonJS 格式
├── css/
│   └── ts-sdk-demo.css      # 样式文件
├── index.d.ts               # TypeScript 类型声明
└── stats.html               # 打包分析报告
```

### 代码格式化

```bash
# 格式化所有文件
pnpm format

# 检查格式是否符合规范（CI 环境使用）
pnpm format:check
```

---

## 📁 项目结构

```
ts-sdk-template/
├── src/                          # 源代码目录
│   ├── api/                      # API 接口层
│   │   └── user.ts               # 用户相关 API（示例）
│   ├── common/                   # 公共资源
│   │   └── event/                # 事件系统
│   ├── components/               # React 组件
│   │   ├── DelayedModal.tsx      # 延迟弹窗组件（示例）
│   │   └── RenderComponent.tsx   # 组件动态渲染工具
│   ├── store/                    # 状态管理
│   │   └── useUserStore.ts       # 用户状态存储（示例）
│   ├── theme/                    # 主题配置
│   │   └── index.ts              # MUI 主题定义
│   ├── types/                    # TypeScript 类型定义
│   │   ├── api/                  # API 相关类型
│   │   └── response/             # 响应数据类型
│   ├── utils/                    # 工具函数
│   │   ├── request.ts            # HTTP 请求封装（装饰器模式）
│   │   ├── store.ts              # 持久化存储工具（基于 Valtio）
│   │   └── index.ts              # 工具函数导出（节流、唯一ID等）
│   └── main.tsx                  # SDK 入口文件
├── dist/                         # 构建输出目录（自动生成）
├── index.html                    # 开发环境 HTML 模板
├── vite.config.mts               # Vite 配置文件
├── tsconfig.json                 # TypeScript 根配置
├── tsconfig.app.json             # 应用程序 TS 配置
├── tsconfig.node.json            # Node.js 环境 TS 配置
├── package.json                  # 项目配置和依赖
└── README.md                     # 项目文档
```

---

## 🎯 核心功能

### 1. 装饰器模式的 HTTP 请求

本模板提供了基于装饰器的优雅 API 调用方式：

```typescript
import Request from "@/utils/request";

/** 用户 API */
export default class UserApi {
  /** 用户登录 */
  @Request.post("/user/login")
  public static async login(data: UserLoginParams, response?: UserLoginResponse): Promise<boolean> {
    if (response) {
      // 处理响应数据
      console.log("登录成功", response);
      return true;
    }
    return false;
  }

  /** 获取用户信息 */
  @Request.get("/user/info")
  public static async getUserInfo(params: { userId: string }, response?: UserInfoResponse): Promise<UserInfo | null> {
    return response?.data || null;
  }
}
```

**支持的功能：**

- ✅ GET、POST、PUT、DELETE 方法
- ✅ 自动处理请求/响应数据
- ✅ 支持进度监听（文件上传/下载）
- ✅ 请求超时控制
- ✅ 请求取消（AbortController）
- ✅ 自定义请求头

**使用示例：**

```typescript
// 基本调用
await UserApi.login({ username: "admin", password: "123456" });

// 带配置的调用
await UserApi.login(
  { username: "admin", password: "123456" },
  {
    timeout: 5000,
    headers: { "X-Custom-Header": "value" },
    onProgress: (progress) => console.log(`上传进度: ${progress}%`),
  }
);

// 请求取消
const controller = new AbortController();
await UserApi.getUserInfo({ userId: "123" }, { signal: controller.signal });
controller.abort(); // 取消请求
```

### 2. 动态组件渲染

提供 `ComponentRenderer` 类，可以在任何地方动态渲染 React 组件：

```typescript
import { ComponentRenderer } from "@/components/RenderComponent";
import DelayedModal from "@/components/DelayedModal";

// 创建渲染器实例
const renderer = new ComponentRenderer(DelayedModal, {
  message: "这是一条来自 SDK 的消息！",
});

// 需要时可以手动卸载
// renderer.unmount();
```

**封装自己的组件：**

```typescript
import { ComponentRenderer } from "@/components/RenderComponent";
import React from "react";

const MyComponent: React.FC<{ title: string; unmount?: () => void }> = ({
  title,
  unmount
}) => {
  return (
    <div>
      <h1>{title}</h1>
      <button onClick={unmount}>关闭</button>
    </div>
  );
};

// 使用示例
const renderer = new ComponentRenderer(MyComponent, {
  title: "我的组件",
});
```

**特性：**

- ✅ 自动注入主题（ThemeProvider）
- ✅ 自动清理 DOM
- ✅ 自动注入 `unmount` 方法到组件 props
- ✅ 支持手动控制生命周期

### 3. 主题系统

集成 Material-UI 主题系统，轻松定制 UI 风格：

```typescript
// src/theme/index.ts
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
});

export default theme;
```

### 4. 持久化状态管理

基于 Valtio 的持久化存储工具，支持自动同步到 localStorage 或 sessionStorage：

```typescript
// src/store/useUserStore.ts
import PersistentStore from "@/utils/store";

interface UserStore {
  name: string;
  age: number;
}

const { store: useUserStore, resetStore: resetUserStore } = new PersistentStore<UserStore>(
  {
    name: "",
    age: 0,
  },
  {
    storageKey: "user-store",
    storageStrategy: "localStorage", // 或 "sessionStorage"
    debounceDelay: 300, // 防抖延迟（毫秒）
    enablePersistence: true, // 是否启用持久化
  }
);

export default useUserStore;
export { resetUserStore };
```

**使用示例：**

```typescript
import useUserStore, { resetUserStore } from "@/store/useUserStore";

// 直接修改状态（自动持久化）
useUserStore.name = "张三";
useUserStore.age = 25;

// 重置到初始状态
resetUserStore();
```

**特性：**

- ✅ 基于 Proxy 的响应式状态
- ✅ 自动持久化到存储
- ✅ 防抖优化，避免频繁写入
- ✅ 支持数据合并（恢复时与初始状态合并）
- ✅ 类型安全的状态管理

### 5. 工具函数

提供常用的工具函数：

```typescript
import { throttle, generateUniqueId } from "@/utils";

// 节流函数
const throttledFn = throttle(() => {
  console.log("执行节流函数");
}, 300);

// 生成唯一ID
const id = generateUniqueId(16); // 默认16位
```

### 6. 路径别名

配置了 `@/` 别名，指向 `src/` 目录：

```typescript
// ❌ 不推荐的相对路径
import { Request } from "../../../utils/request";

// ✅ 推荐使用别名
import { Request } from "@/utils/request";
```

---

## 🛠️ 开发指南

### 添加新的 API

1. 在 `src/types/api/` 定义请求参数类型
2. 在 `src/types/response/` 定义响应数据类型
3. 在 `src/api/` 创建 API 类并使用装饰器

```typescript
// src/types/api/product.ts
export interface ProductListParams {
  page: number;
  pageSize: number;
}

// src/types/response/product.ts
export interface ProductListResponse {
  code: number;
  data: Product[];
  total: number;
}

// src/api/product.ts
import Request from "@/utils/request";

export default class ProductApi {
  @Request.get("/products")
  public static async getList(params: ProductListParams, response?: ProductListResponse) {
    return response?.data || [];
  }
}
```

### 创建新组件

```typescript
// src/components/MyComponent.tsx
import React from "react";
import { Button } from "@mui/material";
import { ComponentRenderer } from "@/components/RenderComponent";

interface MyComponentProps {
  title: string;
  unmount?: () => void;
}

const MyComponent: React.FC<MyComponentProps> = ({ title, unmount }) => {
  return (
    <div>
      <h1>{title}</h1>
      <Button variant="contained" onClick={unmount}>
        关闭
      </Button>
    </div>
  );
};

// 使用示例
// const renderer = new ComponentRenderer(MyComponent, { title: "我的组件" });

export default MyComponent;
```

### 创建状态存储

```typescript
// src/store/useMyStore.ts
import PersistentStore from "@/utils/store";

interface MyStore {
  count: number;
  items: string[];
}

const { store: useMyStore, resetStore: resetMyStore } = new PersistentStore<MyStore>(
  {
    count: 0,
    items: [],
  },
  {
    storageKey: "my-store",
    storageStrategy: "localStorage",
    debounceDelay: 300,
  }
);

export default useMyStore;
export { resetMyStore };
```

### 修改构建配置

编辑 `vite.config.mts` 以调整构建行为：

```typescript
export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/main.tsx"),
      name: "TsSdkDemo", // 修改 UMD 全局变量名
      fileName: (format) => `lib/${pkg.name}.${format}.js`, // 使用 package.json 中的名称
      formats: ["es", "umd", "cjs"], // 选择需要的格式
      cssFileName: `css/${pkg.name}.css`, // CSS 文件名
    },
    rollupOptions: {
      // 外部依赖配置（当前 React 被打包进 SDK，如需外部化可取消注释）
      // external: ["react", "react-dom"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
```

### TypeScript 配置

本项目启用了严格的 TypeScript 检查，包括：

- ✅ `strict: true` - 所有严格检查
- ✅ `noUnusedLocals: true` - 检查未使用的局部变量
- ✅ `noUnusedParameters: true` - 检查未使用的参数
- ✅ `experimentalDecorators: true` - 装饰器支持
- ✅ `emitDecoratorMetadata: true` - 装饰器元数据

---

## 📤 发布到 NPM

### 1. 更新 package.json

```json
{
  "name": "your-sdk-name",
  "version": "1.0.0",
  "description": "Your SDK description",
  "author": "Your Name",
  "main": "dist/lib/your-sdk-name.cjs.js",
  "module": "dist/lib/your-sdk-name.es.js",
  "unpkg": "dist/lib/your-sdk-name.umd.js",
  "jsdelivr": "dist/lib/your-sdk-name.umd.js",
  "types": "dist/index.d.ts",
  "files": ["dist"],
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/your-sdk-name"
  },
  "keywords": ["sdk", "typescript", "react"],
  "peerDependencies": {
    "react": "^19.1.0",
    "react-dom": "^19.1.0"
  }
}
```

### 2. 构建并发布

```bash
# 构建生产版本
pnpm build

# 登录 npm（首次需要）
npm login

# 发布到 npm
npm publish
```

### 3. 在其他项目中使用

```bash
npm install your-sdk-name
# 或
pnpm add your-sdk-name
```

```typescript
import { ComponentRenderer, DelayedModal } from "your-sdk-name";

// 动态渲染组件
const renderer = new ComponentRenderer(DelayedModal, {
  message: "Hello from SDK!",
});
```

---

## 🔧 高级配置

### 环境变量

创建 `.env.development` 和 `.env.production` 文件：

```bash
# .env.development
SDK_BASE_URL=https://api-dev.example.com

# .env.production
SDK_BASE_URL=https://api.example.com
```

在代码中使用：

```typescript
const baseURL = process.env.SDK_BASE_URL;
```

### 自定义 Vite 插件

```typescript
// vite.config.mts
import { defineConfig } from "vite";
import myPlugin from "./plugins/my-plugin";

export default defineConfig({
  plugins: [react(), dts({ insertTypesEntry: true }), myPlugin()],
});
```

### 打包分析

构建完成后，打开 `stats.html` 查看打包分析报告：

```bash
pnpm build
open stats.html  # macOS
# 或
start stats.html  # Windows
```

---

## 🤝 贡献指南

欢迎贡献！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

### 代码规范

- 使用 Prettier 格式化代码
- 遵循 TypeScript 严格模式
- 为新功能添加类型定义
- 保持代码简洁可读

---

## 📄 许可证

本项目采用 [ISC](./LICENSE) 许可证。

---

## 🙏 致谢

感谢以下开源项目：

- [Vite](https://vitejs.dev/) - 极速的构建工具
- [React](https://reactjs.org/) - 用户界面库
- [Material-UI](https://mui.com/) - React UI 组件库
- [TypeScript](https://www.typescriptlang.org/) - JavaScript 类型超集

---

## 📞 联系方式

- 作者: MaoLike
- 问题反馈: [GitHub Issues](https://github.com/yourusername/ts-sdk-template/issues)

---

<div align="center">

**⭐ 如果这个项目对您有帮助，请给个 Star 支持一下！ ⭐**

Made with ❤️ by MaoLike

</div>
