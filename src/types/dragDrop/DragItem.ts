/**
 * 拖拽项类型
 */
import type { ComponentType } from '../component';

/**
 * 拖拽项类型枚举
 */
export enum DragItemType {
  /** 邮件组件（通用） */
  EMAIL_COMPONENT = 'EMAIL_COMPONENT',
  /** 组件实例 */
  COMPONENT_INSTANCE = 'COMPONENT_INSTANCE',
  /** 侧边栏组件 */
  SIDEBAR_COMPONENT = 'SIDEBAR_COMPONENT',
  /** 已有组件 */
  EXISTING_COMPONENT = 'EXISTING_COMPONENT',
}

/**
 * 拖拽的邮件组件数据接口
 */
export interface DraggedEmailComponent {
  /** 组件类型 */
  componentType: ComponentType;
  /** 组件ID（如果是已有组件） */
  id?: string;
  /** 组件数据 */
  data: any; // TODO: 可以进一步类型化
}

/**
 * 侧边栏拖拽项接口
 */
export interface SidebarDragItem {
  type: DragItemType.SIDEBAR_COMPONENT;
  component: DraggedEmailComponent;
}

/**
 * 已有组件拖拽项接口
 */
export interface ExistingComponentDragItem {
  type: DragItemType.EXISTING_COMPONENT;
  componentId: string;
}

/**
 * 所有拖拽项的联合类型
 */
export type DragItem = SidebarDragItem | ExistingComponentDragItem;

