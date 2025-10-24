/**
 * 全局常量定义
 */

/** 最大历史记录数量 */
export const MAX_HISTORY_SIZE = 50;

/** 历史记录保存防抖时间（毫秒） */
export const HISTORY_DEBOUNCE_TIME = 300;

/** 默认邮件容器宽度 */
export const DEFAULT_EMAIL_WIDTH = 600;

/** 默认编辑器主题色 */
export const DEFAULT_PRIMARY_COLOR = "#1976d2";

/** 默认编辑器副色 */
export const DEFAULT_SECONDARY_COLOR = "#dc004e";

/** 最大文件上传大小（字节）*/
export const DEFAULT_MAX_UPLOAD_SIZE = 5 * 1024 * 1024; // 5MB

/** 允许的图片类型 */
export const DEFAULT_ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"] as const;

/** 编辑器模式 */
export const EDITOR_MODE = {
  EDIT: "edit",
  PREVIEW: "preview",
} as const;

/** 拖拽项目类型 */
export const DRAG_ITEM_TYPE = {
  /** 邮件组件 */
  EMAIL_COMPONENT: "EMAIL_COMPONENT",
  /** 组件实例 */
  COMPONENT_INSTANCE: "COMPONENT_INSTANCE",
} as const;
