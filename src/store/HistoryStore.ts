import { proxy } from 'valtio';
import { DocumentSnapshot } from '@/types/store';
import { MAX_HISTORY_SIZE } from '@/utils/constants';

/**
 * 历史记录Store
 * 负责管理撤销/重做历史记录
 */
export class HistoryStore {
  /** 历史记录栈（过去的状态） */
  past: DocumentSnapshot[];

  /** 重做记录栈（未来的状态） */
  future: DocumentSnapshot[];

  /** 最大历史记录数量 */
  readonly maxSize: number;

  constructor(maxSize: number = MAX_HISTORY_SIZE) {
    this.past = [];
    this.future = [];
    this.maxSize = maxSize;
  }

  /**
   * 保存快照到历史记录
   */
  saveSnapshot(snapshot: DocumentSnapshot): void {
    this.past.push(snapshot);
    this.future = []; // 清空重做栈

    // 限制历史记录数量
    if (this.past.length > this.maxSize) {
      this.past.shift();
    }
  }

  /**
   * 获取上一个状态（用于撤销）
   */
  getPreviousSnapshot(): DocumentSnapshot | undefined {
    return this.past.pop();
  }

  /**
   * 获取下一个状态（用于重做）
   */
  getNextSnapshot(): DocumentSnapshot | undefined {
    return this.future.shift();
  }

  /**
   * 将当前状态推入重做栈
   */
  pushToFuture(snapshot: DocumentSnapshot): void {
    this.future.unshift(snapshot);
  }

  /**
   * 将状态推回历史记录栈
   */
  pushToPast(snapshot: DocumentSnapshot): void {
    this.past.push(snapshot);
  }

  /**
   * 检查是否可以撤销
   */
  canUndo(): boolean {
    return this.past.length > 0;
  }

  /**
   * 检查是否可以重做
   */
  canRedo(): boolean {
    return this.future.length > 0;
  }

  /**
   * 获取历史记录数量
   */
  getHistoryCount(): number {
    return this.past.length;
  }

  /**
   * 获取重做记录数量
   */
  getFutureCount(): number {
    return this.future.length;
  }

  /**
   * 清空所有历史记录
   */
  clear(): void {
    this.past = [];
    this.future = [];
  }

  /**
   * 清空重做记录
   */
  clearFuture(): void {
    this.future = [];
  }
}

/**
 * 创建响应式HistoryStore实例
 */
export function createHistoryStore(maxSize?: number): HistoryStore {
  return proxy(new HistoryStore(maxSize)) as HistoryStore;
}

