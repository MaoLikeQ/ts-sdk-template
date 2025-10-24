import { ComponentType, ComponentPropsMap } from './component-props';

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

/**
 * 模板元数据接口
 */
export interface TemplateMetadata {
  /** 模板ID */
  id: string;
  /** 创建时间 */
  createdAt: string;
  /** 更新时间 */
  updatedAt: string;
  /** 版本号 */
  version: string;
}

/**
 * 文档快照接口（用于历史记录）
 */
export interface DocumentSnapshot {
  /** 组件集合 */
  components: Record<string, ComponentData>;
  /** 根级组件ID列表 */
  rootComponentIds: string[];
  /** 时间戳 */
  timestamp: number;
}

/**
 * 编辑器模式
 */
export type EditorMode = 'edit' | 'preview';

/**
 * 拖拽状态接口
 */
export interface DragState {
  /** 是否正在拖拽 */
  isDragging: boolean;
  /** 拖拽源ID */
  sourceId?: string;
  /** 目标父组件ID */
  targetParentId?: string;
  /** 目标索引位置 */
  targetIndex?: number;
}

