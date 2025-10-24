/**
 * 组件类型定义
 */
import type React from 'react';

/**
 * 内容组件类型枚举
 */
export enum ContentComponentType {
  Button = 'Button',
  Text = 'Text',
}

/**
 * 布局组件类型枚举
 */
export enum LayoutComponentType {
  Feedback = 'Feedback',
}

/**
 * 所有组件类型的联合类型
 */
export type ComponentType = 
  | `${ContentComponentType}` 
  | `${LayoutComponentType}`;

/**
 * 组件类型到React组件的映射类型
 */
export type ComponentTypeMap = {
  [K in ComponentType]?: React.ComponentType<any>;
};

/**
 * 邮件组件定义接口
 */
export interface EmailComponent {
  /** 组件名称 */
  name: string;
  /** 组件图标 */
  icon: React.ReactNode;
  /** 组件类型 */
  componentType: ComponentType;
}

