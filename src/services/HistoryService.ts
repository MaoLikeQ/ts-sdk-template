import { DocumentStore } from '@/store/DocumentStore';
import { HistoryStore } from '@/store/HistoryStore';

/**
 * 历史记录服务
 * 负责管理撤销/重做功能
 */
export class HistoryService {
  constructor(
    private documentStore: DocumentStore,
    private historyStore: HistoryStore
  ) {}

  /**
   * 保存当前状态到历史记录
   * 使用structuredClone进行深拷贝（性能优于JSON.parse/stringify）
   */
  saveSnapshot(): void {
    const snapshot = this.documentStore.getSnapshot();
    this.historyStore.saveSnapshot(snapshot);
  }

  /**
   * 撤销操作
   */
  undo(): boolean {
    if (!this.historyStore.canUndo()) {
      return false;
    }

    try {
      // 保存当前状态到重做栈
      const currentSnapshot = this.documentStore.getSnapshot();
      this.historyStore.pushToFuture(currentSnapshot);

      // 恢复上一个状态
      const previousSnapshot = this.historyStore.getPreviousSnapshot();
      if (previousSnapshot) {
        this.documentStore.restoreSnapshot(previousSnapshot);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Error during undo:', error);
      return false;
    }
  }

  /**
   * 重做操作
   */
  redo(): boolean {
    if (!this.historyStore.canRedo()) {
      return false;
    }

    try {
      // 保存当前状态到历史栈
      const currentSnapshot = this.documentStore.getSnapshot();
      this.historyStore.pushToPast(currentSnapshot);

      // 恢复下一个状态
      const nextSnapshot = this.historyStore.getNextSnapshot();
      if (nextSnapshot) {
        this.documentStore.restoreSnapshot(nextSnapshot);
        return true;
      }

      return false;
    } catch (error) {
      console.error('Error during redo:', error);
      return false;
    }
  }

  /**
   * 检查是否可以撤销
   */
  canUndo(): boolean {
    return this.historyStore.canUndo();
  }

  /**
   * 检查是否可以重做
   */
  canRedo(): boolean {
    return this.historyStore.canRedo();
  }

  /**
   * 清空历史记录
   */
  clear(): void {
    this.historyStore.clear();
  }

  /**
   * 获取历史记录数量
   */
  getHistoryCount(): number {
    return this.historyStore.getHistoryCount();
  }

  /**
   * 获取重做记录数量
   */
  getFutureCount(): number {
    return this.historyStore.getFutureCount();
  }
}

