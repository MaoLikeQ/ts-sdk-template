import { proxy } from 'valtio';
import { DragState } from '@/types/store';

/**
 * 拖拽Store
 * 负责管理拖拽状态
 */
export class DragDropStore {
  /** 拖拽状态 */
  dragState: DragState;

  constructor() {
    this.dragState = {
      isDragging: false,
      sourceId: undefined,
      targetParentId: undefined,
      targetIndex: undefined,
    };
  }

  /**
   * 开始拖拽
   */
  startDrag(sourceId?: string): void {
    this.dragState.isDragging = true;
    this.dragState.sourceId = sourceId;
  }

  /**
   * 结束拖拽
   */
  endDrag(): void {
    this.dragState.isDragging = false;
    this.dragState.sourceId = undefined;
    this.dragState.targetParentId = undefined;
    this.dragState.targetIndex = undefined;
  }

  /**
   * 设置拖拽目标
   */
  setTarget(parentId?: string, index?: number): void {
    this.dragState.targetParentId = parentId;
    this.dragState.targetIndex = index;
  }

  /**
   * 更新拖拽状态
   */
  updateDragState(state: Partial<DragState>): void {
    Object.assign(this.dragState, state);
  }

  /**
   * 检查是否正在拖拽
   */
  isDragging(): boolean {
    return this.dragState.isDragging;
  }

  /**
   * 获取拖拽源ID
   */
  getSourceId(): string | undefined {
    return this.dragState.sourceId;
  }

  /**
   * 获取目标信息
   */
  getTarget(): { parentId?: string; index?: number } {
    return {
      parentId: this.dragState.targetParentId,
      index: this.dragState.targetIndex,
    };
  }

  /**
   * 重置拖拽状态
   */
  reset(): void {
    this.dragState = {
      isDragging: false,
      sourceId: undefined,
      targetParentId: undefined,
      targetIndex: undefined,
    };
  }
}

/**
 * 创建响应式DragDropStore实例
 */
export function createDragDropStore(): DragDropStore {
  return proxy(new DragDropStore()) as DragDropStore;
}

