import React from "react";

/**
 * 邮件组件接口
 */
export interface EmailComponent {
  /** 组件名称 */
  name: string;
  /** 组件图标 */
  icon: React.ReactNode;
  /** 组件分类 */
  category: string;
  /** 组件类型 */
  componentType: string;
  /** React组件 */
  component: React.ComponentType<any>;
  /** 默认属性 */
  defaultProps?: Record<string, any>;
  /** 属性配置 */
  propsConfig?: Array<{
    key: string;
    label: string;
    type: 'text' | 'number' | 'boolean' | 'color' | 'select';
    options?: string[];
    defaultValue?: any;
  }>;
  /** 是否为容器组件 */
  isContainer?: boolean;
}
