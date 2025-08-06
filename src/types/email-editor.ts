import { ComponentInstance } from "./drag-drop";
import { EmailComponent } from "@/components/ControlPanel/types";

/**
 * 邮件编辑器配置接口
 */
export interface EmailEditorConfig {
  /** 渲染的DOM容器选择器或元素 */
  container: string | HTMLElement;
  /** 文件上传的基础URL */
  baseURL?: string;
  /** 编辑器主题配置 */
  theme?: EmailEditorTheme;
  /** 默认模板 */
  defaultTemplate?: EmailTemplate;
  /** 上传配置 */
  upload?: UploadConfig;
  /** 回调函数 */
  callbacks?: EmailEditorCallbacks;
}

/**
 * 邮件编辑器主题配置
 */
export interface EmailEditorTheme {
  /** 主色调 */
  primaryColor?: string;
  /** 副色调 */
  secondaryColor?: string;
  /** 编辑器高度 */
  height?: string | number;
  /** 编辑器宽度 */
  width?: string | number;
  /** 是否显示工具栏 */
  showToolbar?: boolean;
}

/**
 * 邮件模板接口
 */
export interface EmailTemplate {
  /** 模板ID */
  id?: string;
  /** 模板名称 */
  name?: string;
  /** 模板内容（HTML） */
  content: string;
  /** 模板预览图 */
  thumbnail?: string;
  /** 创建时间 */
  createdAt?: Date;
  /** 更新时间 */
  updatedAt?: Date;
}

/**
 * 上传配置
 */
export interface UploadConfig {
  /** 上传地址 */
  url?: string;
  /** 文件大小限制（字节） */
  maxSize?: number;
  /** 允许的文件类型 */
  allowedTypes?: string[];
  /** 请求头 */
  headers?: Record<string, string>;
}

/**
 * 邮件编辑器回调函数
 */
export interface EmailEditorCallbacks {
  /** 内容变化回调 */
  onContentChange?: (content: string, template: EmailTemplate) => void;
  /** 保存回调 */
  onSave?: (template: EmailTemplate) => void;
  /** 预览回调 */
  onPreview?: (template: EmailTemplate) => void;
  /** 文件上传回调 */
  onUpload?: (file: File) => Promise<string>;
  /** 错误回调 */
  onError?: (error: Error) => void;
}

/**
 * 邮件编辑器实例接口
 */
export interface IEmailEditor {
  /** 获取当前模板 */
  getTemplate(): EmailTemplate;
  /** 设置模板 */
  setTemplate(template: EmailTemplate): void;
  /** 获取HTML内容 */
  getHTML(): string;
  /** 设置HTML内容 */
  setHTML(html: string): void;
  /** 保存模板 */
  save(): Promise<void>;
  /** 预览模板 */
  preview(): void;
  /** 导出HTML */
  exportHTML(): string;
  /** 销毁编辑器 */
  destroy(): void;
}

/**
 * 编辑器组件属性
 */
export interface EmailEditorComponentProps {
  /** 编辑器配置 */
  config: EmailEditorConfig;
  /** 编辑器实例引用 */
  editorRef?: React.RefObject<IEmailEditor>;
  /** 额外的样式类名 */
  className?: string;
  /** 自定义样式 */
  style?: React.CSSProperties;
}

/**
 * 控制面板组件属性
 */
export interface ControlPanelProps {
  /** 当前模板 */
  template: EmailTemplate;
  /** 模板变化回调 */
  onTemplateChange: (template: EmailTemplate) => void;
  /** 保存回调 */
  onSave: () => void;
  /** 预览回调 */
  onPreview: () => void;
  /** 上传配置 */
  uploadConfig?: UploadConfig;
  /** 导出HTML回调 */
  onExportHTML?: () => Promise<string>;
  /** 导出JSON回调 */
  onExportJSON?: () => Promise<string>;
  /** 导入JSON回调 */
  onImportJSON?: (data: string | object) => void;
}

/**
 * 编辑区域组件属性
 */
export interface EditorAreaProps {
  /** 当前模板 */
  template: EmailTemplate;
  /** 内容变化回调 */
  onContentChange: (content: string) => void;
  /** 编辑器配置 */
  config: EmailEditorConfig;
}

/**
 * 拖拽编辑器配置
 */
export interface DragDropEditorConfig extends EmailEditorConfig {
  /** 是否启用拖拽功能 */
  enableDragDrop?: boolean;
  /** 是否显示组件边框 */
  showComponentBorders?: boolean;
  /** 是否显示拖放提示 */
  showDropHints?: boolean;
}

/**
 * 可视化编辑器区域属性
 */
export interface VisualEditorAreaProps {
  /** 当前模板 */
  template: EmailTemplate;
  /** 组件实例列表 */
  components: ComponentInstance[];
  /** 选中的组件ID */
  selectedComponentId?: string;
  /** 组件变化回调 */
  onComponentsChange: (components: ComponentInstance[]) => void;
  /** 组件选中回调 */
  onComponentSelect: (componentId?: string) => void;
  /** 组件添加回调 */
  onComponentAdd: (component: EmailComponent, targetId?: string, index?: number) => void;
  /** 组件更新回调 */
  onComponentUpdate: (componentId: string, props: Record<string, any>) => void;
  /** 组件删除回调 */
  onComponentDelete: (componentId: string) => void;
  /** 编辑器配置 */
  config: DragDropEditorConfig;
}
