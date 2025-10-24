# 📧 Visual Email Editor SDK

![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React Email](https://img.shields.io/badge/React_Email-000000?style=for-the-badge&logo=react&logoColor=white)
![MUI](https://img.shields.io/badge/MUI_v7-007FFF?style=for-the-badge&logo=mui&logoColor=white)
![Valtio](https://img.shields.io/badge/Valtio-43853D?style=for-the-badge&logo=javascript&logoColor=white)

> 🚀 **一个现代化、高度可扩展的可视化邮件编辑器 SDK**  
> 基于 React 19、TypeScript 5.7 和企业级架构设计，提供完整的拖拽式邮件模板编辑能力。

---

## ✨ 核心特性

### 🎯 **功能特性**

- **🎨 可视化拖拽编辑** - 基于 React DnD，提供流畅的拖拽体验
- **📱 响应式设计** - 支持多种邮件客户端的响应式布局
- **🧩 组件化开发** - 模块化组件库，易于扩展和定制
- **📝 实时预览** - 即时查看邮件渲染效果
- **↩️ 撤销/重做** - 完整的历史记录管理
- **💾 模板管理** - 保存、加载和管理邮件模板
- **🎭 主题定制** - 支持自定义主题和样式

### 🏗️ **架构亮点**

- **🔐 类型安全** - 100% TypeScript，严格类型检查
- **🏛️ 分层架构** - Service 层 + Store 层 + Component 层清晰分离
- **🔌 依赖注入** - ServiceRegistry 实现松耦合设计
- **📦 模块化类型系统** - 按功能域组织的类型定义
- **⚡ 高性能状态管理** - Valtio 全局单例，提供细粒度响应式更新
- **🧪 易于测试** - 清晰的依赖关系，便于单元测试

---

## 🛠️ 技术栈

### 核心技术

- **React 19** - 最新版本，支持并发特性
- **TypeScript 5.7** - 严格类型检查
- **Vite 7** - 快速的开发构建工具
- **Valtio 2.1** - 响应式状态管理

### UI & 交互

- **Material-UI (MUI) v7** - 现代化 UI 组件库
- **React DnD 16** - 拖拽功能实现
- **React Color** - 颜色选择器

### 邮件引擎

- **React Email 4.2** - 基于 React 的邮件模板引擎
- **@react-email/components** - 邮件专用组件库

---

## 🚀 快速开始

### 环境要求

- **Node.js** >= 18.0.0
- **pnpm** (推荐) 或 npm/yarn

### 1. 安装依赖

```bash
# 使用 pnpm (推荐)
pnpm install

# 或使用 npm
npm install
```

### 2. 启动开发服务器

```bash
pnpm dev
```

访问 `http://localhost:5173` 查看演示。

### 3. 构建生产版本

```bash
pnpm build
```

构建产物将输出到 `dist/` 目录。

---

## 📦 作为 SDK 使用

### 安装

```bash
npm install ts-sdk-demo
# 或
pnpm add ts-sdk-demo
```

### 基础使用

```tsx
import { EmailEditor } from "ts-sdk-demo";
import "ts-sdk-demo/dist/style.css";

function App() {
  return (
    <EmailEditor
      config={{
        container: "#email-editor",
        theme: {
          primaryColor: "#1976d2",
        },
        callbacks: {
          onSave: (template) => {
            console.log("保存模板:", template);
          },
          onContentChange: (content, template) => {
            console.log("内容变化:", content);
          },
        },
      }}
    />
  );
}
```

> **⚠️ 注意**：当前版本使用全局单例 Store，同一页面仅支持一个编辑器实例。

---

## 📂 项目结构

```
ts-sdk-template/
├── src/
│   ├── api/                    # API 请求层
│   │   └── user.ts
│   ├── common/                 # 公共资源
│   │   ├── event/             # 事件总线
│   │   └── mui/               # MUI 组件封装
│   ├── components/            # React 组件层
│   │   ├── ControlPanel/      # 左侧组件面板
│   │   ├── DragDrop/          # 拖拽组件
│   │   ├── EmailElement/      # 邮件元素
│   │   │   ├── Block/         # 布局组件
│   │   │   ├── Content/       # 内容组件
│   │   │   └── Popup/         # 弹窗组件
│   │   ├── EmailProperty/     # 属性编辑器
│   │   ├── Setting/           # 设置面板
│   │   └── VisualEditor/      # 可视化编辑核心
│   ├── contexts/              # React Context
│   │   └── ServiceContext.tsx # ServiceRegistry Context
│   ├── core/                  # 核心逻辑层
│   │   ├── EmailEditor.ts     # 编辑器入口 ✨
│   │   └── index.ts           # 统一导出
│   ├── services/              # Service 业务逻辑层 ✨
│   │   ├── DocumentService.ts # 文档操作服务
│   │   ├── HistoryService.ts  # 历史记录服务
│   │   ├── EditorService.ts   # 编辑器状态服务
│   │   └── ServiceRegistry.ts # 服务注册中心（管理 Service 层）
│   ├── store/                 # Store 状态管理层 ✨ (全局单例)
│   │   ├── DocumentStore.ts   # 文档数据 Store
│   │   ├── UIStore.ts         # UI 状态 Store
│   │   ├── HistoryStore.ts    # 历史记录 Store
│   │   ├── DragDropStore.ts   # 拖拽状态 Store
│   │   └── index.ts           # 统一导出
│   ├── types/                 # 类型定义层 ✨
│   │   ├── editor/            # 编辑器相关类型
│   │   │   ├── EditorConfig.ts
│   │   │   ├── EditorTheme.ts
│   │   │   ├── EditorCallbacks.ts
│   │   │   ├── EditorInstance.ts
│   │   │   └── EditorProps.ts
│   │   ├── component/         # 组件类型
│   │   │   ├── ComponentTypes.ts
│   │   │   ├── ComponentProps.ts
│   │   │   └── ComponentData.ts
│   │   ├── store/             # Store 类型
│   │   │   ├── DocumentStore.ts
│   │   │   ├── UIStore.ts
│   │   │   └── DragDropStore.ts
│   │   ├── template/          # 模板类型
│   │   ├── upload/            # 上传类型
│   │   ├── dragDrop/          # 拖拽类型
│   │   └── index.ts           # 统一导出
│   ├── utils/                 # 工具函数
│   │   ├── Constants.ts       # 常量定义
│   │   ├── IdGenerator.ts     # ID 生成器
│   │   ├── Request.ts         # HTTP 请求封装
│   │   ├── RenderComponent.tsx
│   │   └── index.ts
│   ├── theme/                 # 主题配置
│   │   └── index.ts
│   └── main.tsx               # 应用入口
├── docs/                      # 文档目录（预留）
├── dist/                      # 构建输出
├── vite.config.mts            # Vite 配置
├── tsconfig.json              # TypeScript 配置
├── package.json
└── README.md
```

---

## 🏛️ 架构设计

### 分层架构概览

```
┌─────────────────────────────────────────┐
│         Component Layer (React)          │  ← UI 组件层
│  ControlPanel | VisualEditor | Setting  │
└────────────────┬────────────────────────┘
                 │ useService / useStore hooks
                 │ (通过 ServiceContext)
                 ↓
┌─────────────────────────────────────────┐
│      ServiceRegistry (服务注册中心)      │  ← 服务管理
│  提供统一的 Service 和 Store 访问入口   │
└────────────────┬────────────────────────┘
                 │
                 ↓
┌─────────────────────────────────────────┐
│          Service Layer (业务逻辑)        │  ← Service 层
│   DocumentService | HistoryService      │
│        EditorService                     │
└────────────────┬────────────────────────┘
                 │ 操作全局 Store
                 ↓
┌─────────────────────────────────────────┐
│      Store Layer (状态管理 - 全局单例)   │  ← Store 层
│   DocumentStore | UIStore               │
│   HistoryStore | DragDropStore          │
│   (使用 Valtio proxy 创建)              │
└────────────────┬────────────────────────┘
                 │ 类型定义
                 ↓
┌─────────────────────────────────────────┐
│          Type System (类型系统)          │  ← Types 层
│   editor/ | component/ | store/         │
└─────────────────────────────────────────┘
```

### 核心概念

#### 1. **ServiceRegistry - 服务注册中心**

统一管理所有 Service 实例，提供服务访问入口。

```typescript
class ServiceRegistry {
  // 注册 Service（传入全局 Store）
  private documentService: DocumentService;
  private historyService: HistoryService;
  private editorService: EditorService;

  constructor() {
    // 创建 Service 实例，使用全局单例 Store
    this.historyService = new HistoryService(DocumentStore, HistoryStore);
    this.documentService = new DocumentService(DocumentStore);
    this.editorService = new EditorService(UIStore, DragDropStore);
  }

  // 获取 Store（返回全局单例）
  getDocumentStore(): DocumentStore;
  getUIStore(): UIStore;
  getHistoryStore(): HistoryStore;
  getDragDropStore(): DragDropStore;

  // 获取 Service
  getDocumentService(): DocumentService;
  getHistoryService(): HistoryService;
  getEditorService(): EditorService;
}
```

**优势**：

- ✅ 统一的服务访问入口
- ✅ 便于依赖管理和组织
- ✅ 易于单元测试

**注意**：

- ⚠️ 所有 Store 为全局单例（Valtio proxy）
- ⚠️ ServiceRegistry 主要用于组织 Service 层，不支持多实例

#### 2. **Service Layer - 业务逻辑层**

封装所有业务逻辑，组件层通过 Service 操作数据。

```typescript
// DocumentService - 文档操作服务
class DocumentService {
  private documentStore: DocumentStore;

  // 组件创建与管理
  createComponent(type, props): ComponentData;
  addComponent(component, parentId?, index?): boolean;
  removeComponent(componentId): boolean;
  updateComponent(componentId, updates): boolean;

  // 组件移动
  moveComponent(componentId, newParentId, newIndex): boolean;

  // 查询操作
  getComponent(componentId): ComponentData | undefined;
  getChildComponents(parentId): ComponentData[];
  getAllComponents(): ComponentData[];
}

// HistoryService - 历史记录服务
class HistoryService {
  private documentStore: DocumentStore;
  private historyStore: HistoryStore;

  // 历史记录管理
  saveSnapshot(): void;
  undo(): boolean;
  redo(): boolean;

  // 查询操作
  canUndo(): boolean;
  canRedo(): boolean;
  getCurrentSnapshot(): DocumentSnapshot;
}

// EditorService - 编辑器状态服务
class EditorService {
  private uiStore: UIStore;
  private dragDropStore: DragDropStore;

  // UI 状态管理
  selectComponent(componentId): void;
  clearSelection(): void;
  setMode(mode: EditorMode): void;
  toggleSettingPanel(): void;

  // 拖拽状态管理
  setDraggingItem(item): void;
  clearDraggingItem(): void;
}
```

#### 3. **Store Layer - 状态管理层**

使用 Valtio 全局单例 proxy 实现细粒度响应式状态。

```typescript
// DocumentStore - 文档数据 Store（全局单例）
interface IDocumentStore {
  components: Record<string, ComponentData>;  // 所有组件映射
  rootComponentIds: string[];                 // 根组件 ID 列表
  meta: TemplateMetadata;                     // 模板元数据
  rootData: {
    width: number;                            // 邮件宽度
  };
}
const DocumentStore = proxy<IDocumentStore>({ ... });

// UIStore - UI 状态 Store（全局单例）
interface IUIStore {
  selectedComponentId?: string;   // 当前选中组件 ID
  mode: EditorMode;                // 编辑器模式 ('edit' | 'preview')
  isSettingPanelOpen: boolean;    // 设置面板是否打开
}
const UIStore = proxy<IUIStore>({ ... });

// HistoryStore - 历史记录 Store（全局单例）
interface IHistoryStore {
  past: DocumentSnapshot[];   // 历史记录栈
  future: DocumentSnapshot[]; // 重做记录栈
  maxSize: number;            // 最大历史记录数
}
const HistoryStore = proxy<IHistoryStore>({ ... });

// DragDropStore - 拖拽状态 Store（全局单例）
interface IDragDropStore {
  draggingItem: DragItem | null;  // 当前拖拽项
}
const DragDropStore = proxy<IDragDropStore>({ ... });
```

**使用方式**：

```typescript
import { useSnapshot } from 'valtio';
import { DocumentStore, UIStore } from '@/store';

function MyComponent() {
  const documentSnap = useSnapshot(DocumentStore);
  const uiSnap = useSnapshot(UIStore);

  return <div>当前模式: {uiSnap.mode}</div>;
}
```

#### 4. **Type System - 模块化类型系统**

按功能域组织类型定义：

- `editor/` - 编辑器配置、主题、回调
- `component/` - 组件类型、属性、数据
- `store/` - Store 状态类型
- `template/` - 模板相关类型
- `dragDrop/` - 拖拽相关类型

**导入方式**：

```typescript
// 从统一入口导入（推荐）
import { EmailEditorConfig, ComponentData, DocumentSnapshot, EditorMode } from "@/types";

// 或从子模块导入
import { EmailEditorConfig } from "@/types/editor";
import { ComponentData } from "@/types/component";
```

---

## 🎨 使用 React Hooks 访问服务

### 在组件中使用 Service 和 Store

```tsx
import { useDocumentService, useHistoryService, useUIStore } from "ts-sdk-demo";
import { useSnapshot } from "valtio";

function MyComponent() {
  // 1. 获取 Service（通过 ServiceContext）
  const documentService = useDocumentService();
  const historyService = useHistoryService();

  // 2. 获取全局 Store 并创建响应式快照
  const uiStore = useUIStore();
  const { selectedComponentId, mode } = useSnapshot(uiStore);

  // 3. 使用 Service 操作数据
  const handleAddComponent = () => {
    // 创建组件
    const newComponent = documentService.createComponent("Button", {
      text: "按钮",
      href: "#",
    });

    // 添加到文档
    documentService.addComponent(newComponent);

    // 保存历史快照（支持撤销）
    historyService.saveSnapshot();
  };

  const handleUndo = () => {
    if (historyService.canUndo()) {
      historyService.undo();
    }
  };

  return (
    <div>
      <button onClick={handleAddComponent}>添加组件</button>
      <button
        onClick={handleUndo}
        disabled={!historyService.canUndo()}>
        撤销
      </button>
      <p>当前选中: {selectedComponentId || "无"}</p>
      <p>当前模式: {mode}</p>
    </div>
  );
}
```

### 可用的 Hooks

#### Service Hooks（获取业务逻辑服务）

- `useServiceRegistry()` - 获取 ServiceRegistry 实例
- `useDocumentService()` - 获取 DocumentService（文档操作）
- `useHistoryService()` - 获取 HistoryService（历史记录）
- `useEditorService()` - 获取 EditorService（编辑器状态）

#### Store Hooks（获取全局单例 Store）

- `useDocumentStore()` - 获取 DocumentStore（文档数据）
- `useUIStore()` - 获取 UIStore（UI 状态）
- `useHistoryStore()` - 获取 HistoryStore（历史记录）
- `useDragDropStore()` - 获取 DragDropStore（拖拽状态）

> **💡 提示**：Store Hooks 返回的是全局单例对象，需配合 `useSnapshot` 使用以实现响应式更新。

---

## 🔧 开发指南

### 添加新组件

1. **定义组件类型**

```typescript
// src/types/component/ComponentTypes.ts
export enum ContentComponentType {
  Button = "Button",
  Text = "Text",
  Image = "Image", // 新增
}
```

2. **定义组件属性**

```typescript
// src/types/component/ComponentProps.ts
export interface ImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface ComponentPropsMap {
  // ...
  [ContentComponentType.Image]: ImageProps;
}
```

3. **创建 React 组件**

```tsx
// src/components/EmailElement/Content/Image.tsx
import { Img } from "@react-email/components";
import { ImageProps } from "@/types/component";

export default function EmailImage({ src, alt, width, height }: ImageProps) {
  return (
    <Img
      src={src}
      alt={alt}
      width={width}
      height={height}
    />
  );
}
```

4. **注册组件**

```tsx
// src/components/EmailElement/Content/index.tsx
import EmailImage from "./Image";

export const ContentMap = {
  // ...
  [ContentComponentType.Image]: EmailImage,
};

const CustomContentList: EmailComponent[] = [
  // ...
  {
    name: "Image",
    icon: <ImageIcon />,
    componentType: ContentComponentType.Image,
  },
];
```

### 代码规范

- **文件命名**: PascalCase（首字母大写），如 `DocumentService.ts`
- **组件命名**: PascalCase，如 `EmailButton`
- **变量命名**: camelCase，如 `documentService`
- **常量命名**: UPPER_SNAKE_CASE，如 `DEFAULT_EMAIL_WIDTH`
- **类型命名**: PascalCase，如 `ComponentData`

### 提交规范

遵循 Conventional Commits：

```
feat: 新功能
fix: 修复 bug
docs: 文档更新
style: 代码格式（不影响功能）
refactor: 重构
perf: 性能优化
test: 测试相关
chore: 构建/工具相关
```

---

## 📚 相关文档

项目包含详细的架构文档：

- 📄 `TYPES_REFACTORING_COMPLETE.md` - Types 目录重组文档
- 📄 `STORE_FILES_RENAME_COMPLETE.md` - Store 文件重命名文档
- 📄 `FILENAME_CAPITALIZATION_COMPLETE.md` - 文件命名规范文档

---

## 🎯 架构优势总结

### ✅ **类型安全**

- 100% TypeScript 覆盖
- 严格的类型检查
- 类型安全的组件属性映射

### ✅ **清晰的职责分离**

- Component 层：只负责 UI 渲染
- Service 层：封装业务逻辑
- Store 层：管理应用状态（全局单例）
- Types 层：提供类型定义

### ✅ **易于扩展**

- 组件化设计，新增组件简单
- Service 可独立扩展
- Store 按功能域分离
- 模块化类型系统

### ✅ **易于测试**

- Service 可独立测试
- Store 可独立测试
- 组件可通过 Mock Service 测试

### ✅ **高性能**

- Valtio 细粒度响应式更新
- 只有使用到的组件才会重新渲染
- `structuredClone` 优化历史记录性能

### ⚠️ **当前限制**

- 所有 Store 为全局单例
- 不支持同一页面多个编辑器实例
- 如需多实例支持，需重构为实例化 Store

---

## 🤝 贡献指南

我们欢迎所有形式的贡献！

### 贡献流程

1. **Fork 本仓库**
2. **创建特性分支**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **提交更改**
   ```bash
   git commit -m 'feat: Add some AmazingFeature'
   ```
4. **推送到分支**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **创建 Pull Request**

### 开发环境设置

```bash
# 克隆仓库
git clone https://github.com/your-username/ts-sdk-template.git
cd ts-sdk-template

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 代码格式化
pnpm format

# 检查代码格式
pnpm format:check
```

---

## 📄 许可证

本项目基于 [ISC](LICENSE) 许可证开源。

---

## 👥 作者

**MaoLike**

---

## 🙏 致谢

- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [React Email](https://react.email/)
- [Material-UI](https://mui.com/)
- [Valtio](https://valtio.pmnd.rs/)
- [React DnD](https://react-dnd.github.io/react-dnd/about)

---

<div align="center">
  <sub>Built with ❤️ by MaoLike</sub>
</div>
