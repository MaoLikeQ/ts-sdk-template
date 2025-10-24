import { proxy } from "valtio";
import type { DragState } from "@/types/store";

/**
 * 拖拽Store接口
 * 负责管理拖拽状态
 */
export interface IDragDropStore {
  /** 拖拽状态 */
  dragState: DragState;
}

/**
 * 拖拽Store实例（全局单例）
 */
const DragDropStore: IDragDropStore = proxy({
  dragState: {
    isDragging: false,
    sourceId: undefined,
    targetParentId: undefined,
    targetIndex: undefined,
  },
});

export default DragDropStore;
