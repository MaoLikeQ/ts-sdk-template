/**
 * Store相关类型统一导出
 */
export * from './DocumentStore';
export * from './UIStore';
export * from './DragDropStore';

// 重新导出template的TemplateMetadata（因为在store中也会用到）
export type { TemplateMetadata } from '../template';

