import DocumentStore from "@/store/DocumentStore";
import UIStore from "@/store/UIStore";
import HistoryStore from "@/store/HistoryStore";
import DragDropStore from "@/store/DragDropStore";
import { DocumentService } from "./DocumentService";
import { HistoryService } from "./HistoryService";
import { EditorService } from "./EditorService";

/**
 * 服务注册中心
 * 负责创建和管理所有服务实例，提供统一的服务访问入口
 *
 * 注：由于使用全局 Store（单实例模式），ServiceRegistry 主要用于组织和管理 Service 层
 */
export class ServiceRegistry {
  // Services
  private documentService: DocumentService;
  private historyService: HistoryService;
  private editorService: EditorService;

  constructor() {
    // 创建所有Service实例（传入全局Store）
    this.historyService = new HistoryService(DocumentStore, HistoryStore);
    this.documentService = new DocumentService(DocumentStore);
    this.editorService = new EditorService(UIStore, DragDropStore);
  }

  // ========== Store Getters（直接返回全局Store） ==========

  /**
   * 获取文档Store
   */
  getDocumentStore() {
    return DocumentStore;
  }

  /**
   * 获取UI Store
   */
  getUIStore() {
    return UIStore;
  }

  /**
   * 获取历史记录Store
   */
  getHistoryStore() {
    return HistoryStore;
  }

  /**
   * 获取拖拽Store
   */
  getDragDropStore() {
    return DragDropStore;
  }

  // ========== Service Getters ==========

  /**
   * 获取文档服务
   */
  getDocumentService(): DocumentService {
    return this.documentService;
  }

  /**
   * 获取历史记录服务
   */
  getHistoryService(): HistoryService {
    return this.historyService;
  }

  /**
   * 获取编辑器服务
   */
  getEditorService(): EditorService {
    return this.editorService;
  }
}
