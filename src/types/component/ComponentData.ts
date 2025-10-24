/**
 * 组件数据结构类型
 */
import type { ComponentType } from './ComponentTypes';
import type { ComponentPropsMap } from './ComponentProps';

/**
 * 组件数据接口（类型安全版本）
 */
export interface ComponentData<T extends ComponentType = ComponentType> {
  /** 组件唯一ID */
  id: string;
  /** 组件类型 */
  type: T;
  /** 组件属性数据（类型安全） */
  data: ComponentPropsMap[T];
  /** 父组件ID */
  parentId?: string;
  /** 子组件ID列表 */
  children: string[];
  /** 在父组件中的位置索引 */
  index: number;
}

