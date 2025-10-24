// 新架构导出（推荐使用）
export { EmailEditor } from "./EmailEditorNew";

// 旧架构导出（已废弃，仅用于兼容性）
export { EmailEditor as EmailEditorLegacy } from "./EmailEditor";
export { TemplateEditor } from "./TemplateEditor";

// 类型导出
export * from "@/types/editor";

// 新增：Service和Store相关导出
export { ServiceRegistry } from "@/services/ServiceRegistry";
export { DocumentService } from "@/services/DocumentService";
export { HistoryService } from "@/services/HistoryService";
export { EditorService } from "@/services/EditorService";

// Context Hooks导出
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
