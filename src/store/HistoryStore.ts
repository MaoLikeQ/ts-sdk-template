import { proxy } from "valtio";
import type { DocumentSnapshot } from "@/types/store";
import { MAX_HISTORY_SIZE } from "@/utils/constants";

/**
 * 历史记录Store接口
 * 负责管理撤销/重做历史记录
 */
export interface IHistoryStore {
  /** 历史记录栈（过去的状态） */
  past: DocumentSnapshot[];

  /** 重做记录栈（未来的状态） */
  future: DocumentSnapshot[];

  /** 最大历史记录数量 */
  maxSize: number;
}

/**
 * 历史记录Store实例（全局单例）
 */
const HistoryStore: IHistoryStore = proxy({
  past: [],
  future: [],
  maxSize: MAX_HISTORY_SIZE,
});

export default HistoryStore;
