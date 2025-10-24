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
- **🔄 多实例支持** - 同一页面支持多个独立编辑器实例
- **📦 模块化类型系统** - 按功能域组织的类型定义
- **⚡ 高性能状态管理** - Valtio 提供细粒度响应式更新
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
import { EmailEditor } from 'ts-sdk-demo';
import 'ts-sdk-demo/dist/style.css';

function App() {
  return (
    <EmailEditor
      config={{
        container: '#email-editor',
        theme: {
          primaryColor: '#1976d2',
        },
        callbacks: {
          onSave: (template) => {
            console.log('保存模板:', template);
          },
          onContentChange: (content, template) => {
            console.log('内容变化:', content);
          },
        },
      }}
    />
  );
}
```

### 高级用法 - 多实例支持

```tsx
import { EmailEditor } from 'ts-sdk-demo';

function MultiEditorApp() {
  return (
    <div>
      {/* 编辑器实例 1 */}
      <EmailEditor
        config={{
          container: '#editor-1',
          // ... 配置
        }}
      />
      
      {/* 编辑器实例 2 - 完全独立 */}
      <EmailEditor
        config={{
          container: '#editor-2',
          // ... 配置
        }}
      />
    </div>
  );
}
```

每个编辑器实例拥有独立的 `ServiceRegistry`，状态完全隔离。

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
│   │   ├── EditorArea/        # 编辑区域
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
│   │   ├── EmailEditorNew.ts  # 新版编辑器入口 ✨
│   │   ├── EmailEditor.ts     # 旧版编辑器（已废弃）
│   │   ├── TemplateEditor.ts  # 模板编辑器（待移除）
│   │   └── index.ts           # 统一导出
│   ├── services/              # Service 业务逻辑层 ✨
│   │   ├── DocumentService.ts # 文档操作服务
│   │   ├── HistoryService.ts  # 历史记录服务
│   │   ├── EditorService.ts   # 编辑器状态服务
│   │   └── ServiceRegistry.ts # 服务注册中心
│   ├── store/                 # Store 状态管理层 ✨
│   │   ├── DocumentStore.ts   # 文档数据 Store
│   │   ├── UIStore.ts         # UI 状态 Store
│   │   ├── HistoryStore.ts    # 历史记录 Store
│   │   ├── DragDropStore.ts   # 拖拽状态 Store
│   │   ├── EditorStore.ts     # 旧版 Store（已废弃）
│   │   ├── AppStore.ts        # 应用 Store
│   │   └── index.ts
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
│   │   ├── _deprecated/       # 已废弃类型（向后兼容）
│   │   └── index.ts           # 统一导出
│   ├── utils/                 # 工具函数
│   │   ├── constants.ts       # 常量定义
│   │   ├── idGenerator.ts     # ID 生成器
│   │   ├── request.ts         # HTTP 请求封装
│   │   └── renderComponent.tsx
│   ├── theme/                 # 主题配置
│   └── main.tsx               # 应用入口
├── docs/                      # 文档目录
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
                 │ useService hooks
                 ↓
┌─────────────────────────────────────────┐
│          Service Layer (业务逻辑)        │  ← Service 层
│   DocumentService | HistoryService      │
│        EditorService                     │
└────────────────┬────────────────────────┘
                 │ 操作 Store
                 ↓
┌─────────────────────────────────────────┐
│          Store Layer (状态管理)          │  ← Store 层
│   DocumentStore | UIStore               │
│   HistoryStore | DragDropStore          │
└────────────────┬────────────────────────┘
                 │ Valtio Proxy
                 ↓
┌─────────────────────────────────────────┐
│          Type System (类型系统)          │  ← Types 层
│   editor/ | component/ | store/         │
└─────────────────────────────────────────┘
```

### 核心概念

#### 1. **ServiceRegistry - 服务注册中心**

统一管理所有 Service 和 Store 实例，实现依赖注入。

```typescript
class ServiceRegistry {
  // 注册 Store
  private documentStore: DocumentStore;
  private uiStore: UIStore;
  
  // 注册 Service
  private documentService: DocumentService;
  private historyService: HistoryService;
  
  // 获取服务
  getDocumentService(): DocumentService;
  getHistoryService(): HistoryService;
  // ...
}
```

**优势**：
- ✅ 支持多实例隔离
- ✅ 便于依赖管理
- ✅ 易于单元测试

#### 2. **Service Layer - 业务逻辑层**

封装所有业务逻辑，组件层通过 Service 操作数据。

```typescript
// DocumentService - 文档操作
class DocumentService {
  createComponent(type, props): ComponentData;
  addComponent(component, parentId, index): boolean;
  removeComponent(componentId): boolean;
  updateComponent(componentId, updates): boolean;
  moveComponent(componentId, newParentId, newIndex): boolean;
}

// HistoryService - 历史管理
class HistoryService {
  saveSnapshot(): void;
  undo(): boolean;
  redo(): boolean;
  canUndo(): boolean;
  canRedo(): boolean;
}

// EditorService - 编辑器状态
class EditorService {
  selectComponent(componentId): void;
  setMode(mode: 'edit' | 'preview'): void;
  toggleSettingPanel(): void;
}
```

#### 3. **Store Layer - 状态管理层**

使用 Valtio 实现细粒度响应式状态。

```typescript
// DocumentStore - 文档数据
class DocumentStore {
  components: Record<string, ComponentData>;
  rootComponentIds: string[];
  meta: TemplateMetadata;
  rootData: { width: number };
}

// UIStore - UI 状态
class UIStore {
  selectedComponentId?: string;
  mode: 'edit' | 'preview';
  isSettingPanelOpen: boolean;
}

// HistoryStore - 历史记录
class HistoryStore {
  past: DocumentSnapshot[];
  future: DocumentSnapshot[];
  maxSize: number;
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
import {
  EmailEditorConfig,
  ComponentData,
  DocumentSnapshot,
  EditorMode,
} from '@/types';

// 或从子模块导入
import { EmailEditorConfig } from '@/types/editor';
import { ComponentData } from '@/types/component';
```

---

## 🎨 使用 React Hooks 访问服务

### 在组件中使用 Service

```tsx
import { useDocumentService, useHistoryService, useUIStore } from 'ts-sdk-demo';
import { useSnapshot } from 'valtio';

function MyComponent() {
  // 获取 Service
  const documentService = useDocumentService();
  const historyService = useHistoryService();
  
  // 获取响应式 Store 数据
  const uiStore = useUIStore();
  const { selectedComponentId, mode } = useSnapshot(uiStore);
  
  // 使用 Service 操作
  const handleAddComponent = () => {
    const newComponent = documentService.createComponent('Button');
    documentService.addComponent(newComponent);
    historyService.saveSnapshot();
  };
  
  const handleUndo = () => {
    historyService.undo();
  };
  
  return (
    <div>
      <button onClick={handleAddComponent}>添加组件</button>
      <button onClick={handleUndo}>撤销</button>
      <p>当前选中: {selectedComponentId}</p>
      <p>当前模式: {mode}</p>
    </div>
  );
}
```

### 可用的 Hooks

- `useServiceRegistry()` - 获取 ServiceRegistry
- `useDocumentService()` - 获取 DocumentService
- `useHistoryService()` - 获取 HistoryService
- `useEditorService()` - 获取 EditorService
- `useDocumentStore()` - 获取 DocumentStore
- `useUIStore()` - 获取 UIStore
- `useHistoryStore()` - 获取 HistoryStore
- `useDragDropStore()` - 获取 DragDropStore

---

## 🔧 开发指南

### 添加新组件

1. **定义组件类型**

```typescript
// src/types/component/ComponentTypes.ts
export enum ContentComponentType {
  Button = 'Button',
  Text = 'Text',
  Image = 'Image',  // 新增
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
import { Img } from '@react-email/components';
import { ImageProps } from '@/types/component';

export default function EmailImage({ src, alt, width, height }: ImageProps) {
  return <Img src={src} alt={alt} width={width} height={height} />;
}
```

4. **注册组件**

```tsx
// src/components/EmailElement/Content/index.tsx
import EmailImage from './Image';

export const ContentMap = {
  // ...
  [ContentComponentType.Image]: EmailImage,
};

const CustomContentList: EmailComponent[] = [
  // ...
  {
    name: 'Image',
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
- 📄 `src/services/README.md` - Service 层说明
- 📄 `src/store/README.md` - Store 层说明
- 📄 `src/models/README.md` - Model 层说明

---

## 🎯 架构优势总结

### ✅ **类型安全**
- 100% TypeScript 覆盖
- 严格的类型检查
- 类型安全的组件属性映射

### ✅ **清晰的职责分离**
- Component 层：只负责 UI 渲染
- Service 层：封装业务逻辑
- Store 层：管理应用状态
- Types 层：提供类型定义

### ✅ **易于扩展**
- 组件化设计，新增组件简单
- Service 可独立扩展
- Store 按功能域分离

### ✅ **易于测试**
- Service 可独立测试
- Store 可独立测试
- 组件可通过 Mock Service 测试

### ✅ **多实例支持**
- ServiceRegistry 实现实例隔离
- 同一页面可运行多个编辑器
- 每个实例状态完全独立

### ✅ **高性能**
- Valtio 细粒度响应式更新
- 只有使用到的组件才会重新渲染
- `structuredClone` 优化历史记录性能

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
