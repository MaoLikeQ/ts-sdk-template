// 核心编辑器导出
export { EmailEditor } from "./EmailEditor";

// 类型导出
export * from "@/types/editor";

// Service 层导出
export { ServiceRegistry } from "@/services/ServiceRegistry";
export { DocumentService } from "@/services/DocumentService";
export { HistoryService } from "@/services/HistoryService";
export { EditorService } from "@/services/EditorService";

// Context Hooks 导出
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
