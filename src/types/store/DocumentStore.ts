/**
 * 文档Store相关类型
 */
import type { ComponentData } from '../component';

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

