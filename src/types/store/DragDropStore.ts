/**
 * 拖拽Store相关类型
 */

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

