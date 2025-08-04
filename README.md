# 📧 邮件编辑器 SDK

基于 React + MUI + react-email 的强大邮件编辑器SDK，提供完整的邮件模板编辑功能。该项目基于 TypeScript SDK 开发模板构建，集成了现代化的开发工具链。

**本项目使用 `pnpm` 进行包管理。**

## 🎯 项目概述

本SDK提供了一个完整的邮件编辑器解决方案，支持：
- 📝 HTML代码编辑和实时预览
- 🎨 丰富的邮件模板和元素库
- 📤 文件上传和图片管理
- 💾 撤销/重做操作
- 📱 响应式设计

## ✨ 邮件编辑器功能

### 🎨 编辑器特性
- **双模式编辑**: 支持HTML代码编辑和可视化预览
- **实时预览**: 代码更改实时反映在预览区域
- **撤销重做**: 完整的编辑历史管理
- **工具栏**: 常用格式化工具（粗体、斜体、下划线等）

### 📋 模板管理
- **预设模板**: 内置多种邮件模板（通知、营销等）
- **模板保存**: 支持自定义模板的保存和加载
- **模板导出**: 一键导出HTML文件

### 🎭 元素库
- **常用元素**: 标题、段落、按钮、分割线等
- **快速插入**: 点击即可插入到编辑器中
- **样式预设**: 预配置的美观样式

### 📤 文件管理
- **图片上传**: 支持拖拽或点击上传图片
- **文件类型**: 支持 JPG、PNG、GIF、WebP 格式
- **大小限制**: 可配置文件大小限制（默认5MB）

### 🎯 SDK特性
- **构建与打包**: 使用 `vite` 进行高效打包，支持输出 ESM, UMD, CJS 多种格式
- **路径别名**: 默认配置 `@/` 指向 `src/` 目录，简化模块导入
- **类型声明**: 自动生成并打包 `.d.ts` 类型声明文件，提供完整的 TypeScript 支持
- **装饰器支持**: 已开启对 TypeScript 装饰器的支持

## 📦 安装使用

### NPM 安装
```bash
npm install ts-sdk-demo
# 或
pnpm add ts-sdk-demo
```

### CDN 引入
```html
<script src="https://unpkg.com/ts-sdk-demo@latest/dist/lib/index.umd.js"></script>
```

## 🚀 快速开始

### 基础用法

```typescript
import { EmailEditor } from 'ts-sdk-demo';

// 创建编辑器实例
const editor = new EmailEditor({
  container: '#email-editor-container', // DOM容器
  baseURL: 'https://api.example.com',   // 文件上传地址
  theme: {
    primaryColor: '#1976d2',
    height: '600px',
    showToolbar: true,
  },
  callbacks: {
    onSave: (template) => {
      console.log('保存模板:', template);
    },
    onPreview: (template) => {
      console.log('预览模板:', template);
    },
    onContentChange: (content, template) => {
      console.log('内容变化:', content);
    },
  },
});
```

### 高级配置

```typescript
const advancedConfig = {
  container: '#editor',
  baseURL: 'https://api.example.com/upload',
  
  // 主题配置
  theme: {
    primaryColor: '#1976d2',      // 主色调
    secondaryColor: '#dc004e',    // 副色调
    height: '700px',              // 编辑器高度
    width: '100%',                // 编辑器宽度
    showToolbar: true,            // 显示工具栏
  },
  
  // 上传配置
  upload: {
    url: '/api/upload',           // 上传接口
    maxSize: 10 * 1024 * 1024,    // 最大10MB
    allowedTypes: [               // 允许的文件类型
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp'
    ],
    headers: {                    // 请求头
      'Authorization': 'Bearer your-token'
    }
  },
  
  // 默认模板
  defaultTemplate: {
    name: '我的模板',
    content: '<h1>欢迎使用邮件编辑器</h1>'
  },
  
  // 回调函数
  callbacks: {
    onContentChange: (content, template) => {
      // 内容变化时触发
      localStorage.setItem('draft', content);
    },
    
    onSave: async (template) => {
      // 保存模板时触发
      const response = await fetch('/api/templates', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(template)
      });
      return response.json();
    },
    
    onPreview: (template) => {
      // 预览模板时触发
      window.open(`/preview?content=${encodeURIComponent(template.content)}`);
    },
    
    onUpload: async (file) => {
      // 自定义文件上传
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      
      const result = await response.json();
      return result.url; // 返回文件URL
    },
    
    onError: (error) => {
      // 错误处理
      console.error('编辑器错误:', error);
      alert(`发生错误: ${error.message}`);
    }
  }
};

const editor = new EmailEditor(advancedConfig);
```

### API 方法

```typescript
// 获取当前模板
const template = editor.getTemplate();

// 设置模板
editor.setTemplate({
  name: '新模板',
  content: '<h1>新内容</h1>'
});

// 获取HTML内容
const html = editor.getHTML();

// 设置HTML内容
editor.setHTML('<p>新的HTML内容</p>');

// 保存模板
await editor.save();

// 预览模板
editor.preview();

// 导出HTML
const htmlContent = editor.exportHTML();

// 销毁编辑器
editor.destroy();
```

## 🛠 开发指南 (Development)

### 1. 前提条件：安装 pnpm

如果您的电脑尚未安装 `pnpm`，请先通过 `npm` 全局安装它。您只需执行一次此操作。

```bash
npm install -g pnpm
```

### 2. 安装项目依赖

克隆或下载本模板后，在项目根目录下运行以下命令来安装所有必需的开发依赖。

```bash
pnpm install
```

### 3. 启动开发模式

此命令会启动 Vite 开发服务器，并监听文件变化，实现热重载和浏览器预览。

```bash
pnpm dev
```

### 4. 执行生产构建

此命令会执行类型检查，并将您的代码打包为用于生产环境的 SDK JS 文件，输出到 `dist` 目录。

```bash
pnpm build
```

## 📚 文档

- **[技术文档](docs/TECHNICAL.md)** - 详细的技术实现文档
- **[API文档](#api-方法)** - 完整的API使用说明
- **[配置选项](#高级配置)** - 所有配置项说明

## 🌟 特色功能演示

访问开发服务器查看完整的功能演示：

```bash
pnpm run dev
```

然后在浏览器中打开 `http://localhost:5173` 查看演示页面。

## 📋 使用场景

- **营销邮件**: 创建精美的营销推广邮件
- **系统通知**: 发送系统通知和提醒邮件
- **新闻简报**: 制作定期发送的新闻简报
- **事务邮件**: 订单确认、密码重置等事务性邮件

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 ISC 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 支持

如果您在使用过程中遇到问题，请：

1. 查看 [技术文档](docs/TECHNICAL.md)
2. 提交 [Issue](https://github.com/your-repo/issues)
3. 联系维护团队

## 📝 总结

本邮件编辑器SDK为开发者提供了一个完整的邮件模板编辑解决方案。基于现代化的技术栈，提供丰富的功能和灵活的配置选项，可以轻松集成到任何Web应用中。

**主要优势：**
- 🚀 开箱即用，配置简单
- 🎨 界面美观，交互友好  
- 🔧 功能完整，扩展性强
- 📱 响应式设计，兼容各种设备
- 💻 TypeScript支持，类型安全
