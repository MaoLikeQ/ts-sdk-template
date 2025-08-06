# 邮件编辑器 SDK 技术文档

## 架构设计

### 核心组件

#### 1. EmailEditor 核心类

- **位置**: `src/components/EmailEditor/EmailEditor.ts`
- **职责**: 管理编辑器实例、配置处理、生命周期管理
- **功能**:
  - 编辑器实例化和销毁
  - 配置合并和验证
  - React 组件渲染
  - 回调函数处理

#### 2. EmailEditorComponent 主组件

- **位置**: `src/components/EmailEditor/EmailEditorComponent.tsx`
- **职责**: 主要的React组件，负责左右布局
- **功能**:
  - 左右布局管理
  - 主题配置应用
  - 状态管理
  - 事件传递

#### 3. EditorArea 编辑区域

- **位置**: `src/components/EmailEditor/EditorArea.tsx`
- **职责**: 左侧编辑区域
- **功能**:
  - HTML代码编辑
  - 实时预览
  - 撤销/重做
  - 工具栏操作

#### 4. ControlPanel 操作面板

- **位置**: `src/components/EmailEditor/ControlPanel.tsx`
- **职责**: 右侧操作区域
- **功能**:
  - 模板管理
  - 文件上传
  - 常用元素插入
  - 工具操作

### 类型定义

#### 主要接口

```typescript
// 编辑器配置
interface EmailEditorConfig {
  container: string | HTMLElement;
  baseURL?: string;
  theme?: EmailEditorTheme;
  defaultTemplate?: EmailTemplate;
  upload?: UploadConfig;
  callbacks?: EmailEditorCallbacks;
}

// 邮件模板
interface EmailTemplate {
  id?: string;
  name?: string;
  content: string;
  thumbnail?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// 编辑器实例
interface IEmailEditor {
  getTemplate(): EmailTemplate;
  setTemplate(template: EmailTemplate): void;
  getHTML(): string;
  setHTML(html: string): void;
  save(): Promise<void>;
  preview(): void;
  exportHTML(): string;
  destroy(): void;
}
```

## 技术栈

### 核心依赖

- **React 19.1.0**: UI框架
- **Material-UI 7.2.0**: UI组件库
- **react-email**: 邮件模板处理
- **TypeScript**: 类型安全
- **Vite**: 构建工具

### 开发依赖

- **@vitejs/plugin-react-swc**: React支持
- **vite-plugin-dts**: TypeScript声明文件生成
- **prettier**: 代码格式化

## 构建配置

### Vite 配置

```typescript
export default defineConfig({
  plugins: [react(), dts({ insertTypesEntry: true })],
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.ts"),
      name: "TsSdkDemo",
      fileName: (format) => `lib/index.${format}.js`,
      formats: ["es", "umd", "cjs"],
    },
  },
});
```

### TypeScript 配置

- 启用装饰器支持
- 路径别名配置
- 严格模式检查
- 声明文件生成

## 状态管理

### 编辑器状态

- `currentTemplate`: 当前编辑的模板
- `htmlContent`: HTML内容
- `undoStack`: 撤销栈
- `redoStack`: 重做栈
- `activeTab`: 当前激活的标签页

### 事件流

1. 用户操作 → 组件事件
2. 组件事件 → 状态更新
3. 状态更新 → 回调函数
4. 回调函数 → 外部处理

## 扩展点

### 自定义主题

```typescript
const config = {
  theme: {
    primaryColor: "#1976d2",
    secondaryColor: "#dc004e",
    height: "600px",
    width: "100%",
    showToolbar: true,
  },
};
```

### 文件上传集成

```typescript
const config = {
  upload: {
    url: "https://api.example.com/upload",
    maxSize: 5 * 1024 * 1024,
    allowedTypes: ["image/jpeg", "image/png"],
    headers: {
      Authorization: "Bearer token",
    },
  },
};
```

### 回调函数

```typescript
const config = {
  callbacks: {
    onContentChange: (content, template) => {
      // 内容变化处理
    },
    onSave: async (template) => {
      // 保存处理
    },
    onPreview: (template) => {
      // 预览处理
    },
    onUpload: async (file) => {
      // 文件上传处理
      return "uploaded-file-url";
    },
    onError: (error) => {
      // 错误处理
    },
  },
};
```

## 性能优化

### React 优化

- 使用 `useCallback` 防止不必要的重渲染
- 合理使用 `useState` 和 `useEffect`
- 组件懒加载

### 内存管理

- 编辑器销毁时清理事件监听
- React 根节点正确卸载
- 避免内存泄漏

## 开发指南

### 添加新功能

1. 在对应组件中添加功能
2. 更新类型定义
3. 添加配置选项
4. 更新文档

### 调试技巧

```typescript
// 开启调试模式
const editor = new EmailEditor({
  container: "#editor",
  callbacks: {
    onContentChange: (content, template) => {
      console.log("内容变化:", { content, template });
    },
  },
});
```

### 单元测试

- 使用 Jest 和 React Testing Library
- 测试核心功能和边界情况
- 模拟用户交互

## 部署指南

### 构建

```bash
pnpm build
```

### 发布

```bash
npm publish
```

### CDN 使用

```html
<script src="https://unpkg.com/ts-sdk-demo@latest/dist/lib/index.umd.js"></script>
```

## 已知问题

### 兼容性

- IE 11 及以下版本不支持
- 需要现代浏览器支持 ES6+

### 限制

- 单个页面只能有一个编辑器实例
- 文件上传需要后端支持
- 大文件处理性能有限

## 更新日志

### v1.0.0

- 初始版本发布
- 基础编辑功能
- 文件上传支持
- 预设模板功能
