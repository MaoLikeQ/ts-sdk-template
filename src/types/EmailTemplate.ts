/**
 * 邮件模板JSON数据约束类型定义
 * 注意：此类型定义不包含 name 属性，仅用于数据约束
 */

/**
 * 基础样式对象类型
 */
export interface BaseStyles {
  [key: string]: string | number | undefined;
}

/**
 * 基础组件数据接口
 */
export interface BaseComponentData {
  [key: string]: any;
}

/**
 * 邮件模板根容器配置
 */
export interface EmailTemplateContainer {
  /** 容器ID */
  id: string;
  /** 容器样式 */
  styles: BaseStyles;
  /** 容器数据 */
  data: BaseComponentData;
}

/**
 * 基础邮件组件接口
 */
export interface BaseEmailComponent {
  /** 组件唯一ID */
  id: string;
  /** 组件类型 */
  type: string;
  /** 组件数据 */
  data: BaseComponentData;
  /** 组件样式 */
  styles: BaseStyles;
  /** 子组件列表（可选） */
  children?: BaseEmailComponent[];
}

/**
 * Button组件数据类型
 */
export interface ButtonComponentData extends BaseComponentData {
  label: string;
  href: string;
  target?: string;
}

/**
 * 特定类型的邮件组件接口
 */
export interface ButtonComponent extends BaseEmailComponent {
  type: 'Button';
  data: ButtonComponentData;
}


/**
 * 所有支持的邮件组件类型联合
 */
export type EmailTemplateComponent =
  ButtonComponent

/**
 * 完整的邮件模板数据结构
 */
export interface EmailTemplateData {
  /** 模板ID */
  id: string;
  /** 模板描述 */
  description: string;
  /** 根容器配置 */
  container: EmailTemplateContainer;
  /** 组件列表 */
  components: EmailTemplateComponent[];
  /** 创建时间 */
  createdAt: string;
  /** 更新时间 */
  updatedAt: string;
}

/**
 * 组件类型常量
 */
export const EMAIL_COMPONENT_TYPES = {
  BUTTON: 'Button',
} as const;

export type EmailComponentType = typeof EMAIL_COMPONENT_TYPES[keyof typeof EMAIL_COMPONENT_TYPES];
