/**
 * 编辑器配置类型
 */
import type { EmailEditorTheme } from './EditorTheme';
import type { EmailEditorCallbacks } from './EditorCallbacks';
import type { EmailTemplate } from '../template';
import type { UploadConfig } from '../upload';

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
 * 拖拽编辑器配置（扩展配置）
 */
export interface DragDropEditorConfig extends EmailEditorConfig {
  /** 是否启用拖拽功能 */
  enableDragDrop?: boolean;
  /** 是否显示组件边框 */
  showComponentBorders?: boolean;
  /** 是否显示拖放提示 */
  showDropHints?: boolean;
}

