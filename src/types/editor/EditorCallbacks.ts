/**
 * 编辑器回调函数类型
 */
import type { EmailTemplate } from '../template';

/**
 * 邮件编辑器回调函数接口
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

