/**
 * 组件Props类型定义
 * 为每个组件定义严格的Props类型，确保类型安全
 */

/**
 * Button组件Props
 */
export interface ButtonComponentProps {
  /** 按钮文本 */
  label: string;
  /** 跳转链接 */
  href: string;
  /** 跳转方式 */
  target?: '_blank' | '_self' | '_parent' | '_top';
  /** 按钮宽度 */
  width?: string | number;
  /** 文字颜色 */
  color?: string;
  /** 背景颜色 */
  backgroundColor?: string;
  /** 字体家族 */
  fontFamily?: string;
  /** 字体粗细 */
  fontWeight?: string | number;
  /** 行高 */
  lineHeight?: string | number;
  /** 字间距 */
  letterSpacing?: string | number;
  /** 内边距 */
  padding?: string | number;
  /** 圆角 */
  borderRadius?: string | number;
}

/**
 * Text组件Props
 */
export interface TextComponentProps {
  /** 文本内容 */
  content: string;
  /** 字体大小 */
  fontSize?: string | number;
  /** 文字颜色 */
  color?: string;
  /** 字体家族 */
  fontFamily?: string;
  /** 字体粗细 */
  fontWeight?: string | number;
  /** 行高 */
  lineHeight?: string | number;
  /** 文本对齐 */
  textAlign?: 'left' | 'center' | 'right' | 'justify';
}

/**
 * Feedback组件Props
 */
export interface FeedbackComponentProps {
  /** 反馈类型 */
  type?: 'success' | 'error' | 'warning' | 'info';
  /** 标题 */
  title?: string;
  /** 描述文本 */
  description?: string;
  /** 按钮文本 */
  buttonText?: string;
  /** 按钮链接 */
  buttonLink?: string;
}

/**
 * 组件类型到Props的映射
 * 使用此类型可确保组件数据的类型安全
 */
export type ComponentPropsMap = {
  Button: ButtonComponentProps;
  Text: TextComponentProps;
  Feedback: FeedbackComponentProps;
};

/**
 * 组件类型枚举
 */
export type ComponentType = keyof ComponentPropsMap;

/**
 * 获取指定组件类型的Props类型
 */
export type PropsOfComponent<T extends ComponentType> = ComponentPropsMap[T];

/**
 * 默认Props工厂
 */
export const defaultComponentProps: ComponentPropsMap = {
  Button: {
    label: '按钮',
    href: 'https://react.email',
    target: '_blank',
    width: '100%',
    color: 'rgb(255,255,255)',
    backgroundColor: 'rgb(79,70,229)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    fontWeight: 600,
    lineHeight: 1.5,
    letterSpacing: 'normal',
    padding: 12,
    borderRadius: 8,
  },
  Text: {
    content: '这是一段文本',
    fontSize: 14,
    color: 'rgb(0,0,0)',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    fontWeight: 400,
    lineHeight: 1.5,
    textAlign: 'left',
  },
  Feedback: {
    type: 'info',
    title: '反馈标题',
    description: '这是反馈描述',
    buttonText: '点击按钮',
    buttonLink: 'https://react.email',
  },
};

