/**
 * 编辑器主题配置类型
 */

/**
 * 邮件编辑器主题配置接口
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

