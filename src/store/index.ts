/**
 * Store模块导出
 * 所有Store均为全局单例，使用Valtio proxy创建
 */
export { default as DocumentStore } from "./DocumentStore";
export { default as UIStore } from "./UIStore";
export { default as HistoryStore } from "./HistoryStore";
export { default as DragDropStore } from "./DragDropStore";

// 导出Store类型接口
export type { IDocumentStore } from "./DocumentStore";
export type { IUIStore } from "./UIStore";
export type { IHistoryStore } from "./HistoryStore";
export type { IDragDropStore } from "./DragDropStore";
