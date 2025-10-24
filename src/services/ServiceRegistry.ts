import { DocumentStore, createDocumentStore } from '@/store/DocumentStore';
import { UIStore, createUIStore } from '@/store/UIStore';
import { HistoryStore, createHistoryStore } from '@/store/HistoryStore';
import { DragDropStore, createDragDropStore } from '@/store/DragDropStore';
import { DocumentService } from './DocumentService';
import { HistoryService } from './HistoryService';
import { EditorService } from './EditorService';

/**
 * 服务注册中心
 * 负责创建和管理所有服务实例，实现依赖注入
 * 每个编辑器实例有独立的ServiceRegistry，确保实例隔离
 */
export class ServiceRegistry {
  // Stores
  private documentStore: DocumentStore;
  private uiStore: UIStore;
  private historyStore: HistoryStore;
  private dragDropStore: DragDropStore;

  // Services
  private documentService: DocumentService;
  private historyService: HistoryService;
  private editorService: EditorService;

  constructor() {
    // 创建所有Store实例
    this.documentStore = createDocumentStore();
    this.uiStore = createUIStore();
    this.historyStore = createHistoryStore();
    this.dragDropStore = createDragDropStore();

    // 创建所有Service实例（依赖注入）
    this.historyService = new HistoryService(this.documentStore, this.historyStore);
    this.documentService = new DocumentService(this.documentStore);
    this.editorService = new EditorService(this.uiStore, this.dragDropStore);
  }

  // ========== Store Getters ==========

  /**
   * 获取文档Store
   */
  getDocumentStore(): DocumentStore {
    return this.documentStore;
  }

  /**
   * 获取UI Store
   */
  getUIStore(): UIStore {
    return this.uiStore;
  }

  /**
   * 获取历史记录Store
   */
  getHistoryStore(): HistoryStore {
    return this.historyStore;
  }

  /**
   * 获取拖拽Store
   */
  getDragDropStore(): DragDropStore {
    return this.dragDropStore;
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

  // ========== 生命周期方法 ==========

  /**
   * 销毁所有服务和存储
   * 用于清理编辑器实例
   */
  dispose(): void {
    // 清空所有Store
    this.documentStore.clear();
    this.uiStore.reset();
    this.historyStore.clear();
    this.dragDropStore.reset();

    // 注意：这里不需要显式销毁对象，JavaScript GC会处理
    // 但可以添加清理逻辑如果有事件监听器等
  }

  /**
   * 重置所有状态
   */
  reset(): void {
    this.documentStore.clear();
    this.uiStore.reset();
    this.historyStore.clear();
    this.dragDropStore.reset();
  }

  /**
   * 获取所有服务的映射（用于调试）
   */
  getAllServices(): {
    documentService: DocumentService;
    historyService: HistoryService;
    editorService: EditorService;
  } {
    return {
      documentService: this.documentService,
      historyService: this.historyService,
      editorService: this.editorService,
    };
  }

  /**
   * 获取所有Store的映射（用于调试）
   */
  getAllStores(): {
    documentStore: DocumentStore;
    uiStore: UIStore;
    historyStore: HistoryStore;
    dragDropStore: DragDropStore;
  } {
    return {
      documentStore: this.documentStore,
      uiStore: this.uiStore,
      historyStore: this.historyStore,
      dragDropStore: this.dragDropStore,
    };
  }
}

