// 导出核心编辑器
export { EmailEditor } from "@/core/EmailEditor";

// 导出类型定义
export * from "@/types/editor";

// 导出 Service 层
export { ServiceRegistry } from "@/services/ServiceRegistry";
export { DocumentService } from "@/services/DocumentService";
export { HistoryService } from "@/services/HistoryService";
export { EditorService } from "@/services/EditorService";

// 导出 Store 层
export { DocumentStore, UIStore, HistoryStore, DragDropStore } from "@/store";

// 导出 Context Hooks
export {
  ServiceProvider,
  useServiceRegistry,
  useDocumentService,
  useHistoryService,
  useEditorService,
  useDocumentStore,
  useUIStore,
  useHistoryStore,
  useDragDropStore,
} from "@/contexts/ServiceContext";
