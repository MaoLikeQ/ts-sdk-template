import type { IDocumentStore } from "@/store/DocumentStore";
import type { IHistoryStore } from "@/store/HistoryStore";

/**
 * 历史记录服务
 * 负责管理撤销/重做功能
 */
export class HistoryService {
  constructor(
    private documentStore: IDocumentStore,
    private historyStore: IHistoryStore
  ) {}

  /**
   * 保存当前状态到历史记录
   * 使用structuredClone进行深拷贝（性能优于JSON.parse/stringify）
   */
  saveSnapshot(): void {
    const snapshot = {
      components: structuredClone(this.documentStore.components),
      rootComponentIds: [...this.documentStore.rootComponentIds],
      timestamp: Date.now(),
    };

    // 将快照添加到历史栈
    this.historyStore.past.push(snapshot);

    // 清空重做栈
    this.historyStore.future = [];

    // 限制历史栈大小
    if (this.historyStore.past.length > this.historyStore.maxSize) {
      this.historyStore.past.shift();
    }
  }

  /**
   * 撤销
   * @returns 是否成功撤销
   */
  undo(): boolean {
    if (this.historyStore.past.length === 0) return false;

    // 保存当前状态到future
    const currentState = {
      components: structuredClone(this.documentStore.components),
      rootComponentIds: [...this.documentStore.rootComponentIds],
      timestamp: Date.now(),
    };
    this.historyStore.future.push(currentState);

    // 恢复past中的最后一个状态
    const snapshot = this.historyStore.past.pop()!;
    this.documentStore.components = snapshot.components;
    this.documentStore.rootComponentIds = snapshot.rootComponentIds;
    this.documentStore.meta.updatedAt = new Date().toISOString();

    return true;
  }

  /**
   * 重做
   * @returns 是否成功重做
   */
  redo(): boolean {
    if (this.historyStore.future.length === 0) return false;

    // 保存当前状态到past
    const currentState = {
      components: structuredClone(this.documentStore.components),
      rootComponentIds: [...this.documentStore.rootComponentIds],
      timestamp: Date.now(),
    };
    this.historyStore.past.push(currentState);

    // 恢复future中的最后一个状态
    const snapshot = this.historyStore.future.pop()!;
    this.documentStore.components = snapshot.components;
    this.documentStore.rootComponentIds = snapshot.rootComponentIds;
    this.documentStore.meta.updatedAt = new Date().toISOString();

    return true;
  }

  /**
   * 是否可以撤销
   */
  canUndo(): boolean {
    return this.historyStore.past.length > 0;
  }

  /**
   * 是否可以重做
   */
  canRedo(): boolean {
    return this.historyStore.future.length > 0;
  }

  /**
   * 清空历史记录
   */
  clear(): void {
    this.historyStore.past = [];
    this.historyStore.future = [];
  }

  /**
   * 获取历史记录统计信息
   */
  getStats() {
    return {
      pastCount: this.historyStore.past.length,
      futureCount: this.historyStore.future.length,
      maxSize: this.historyStore.maxSize,
    };
  }
}
