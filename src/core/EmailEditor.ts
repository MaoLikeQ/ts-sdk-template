import React from "react";
import { createRoot, Root } from "react-dom/client";
import { EmailEditorConfig, IEmailEditor, EmailEditorCallbacks } from "@/types/editor";
import { EmailEditorComponent } from "@/components/EmailEditorComponent";
import { ServiceRegistry } from "@/services/ServiceRegistry";
import { DEFAULT_PRIMARY_COLOR, DEFAULT_SECONDARY_COLOR, DEFAULT_MAX_UPLOAD_SIZE, DEFAULT_ALLOWED_IMAGE_TYPES } from "@/utils/Constants";
import ThemeStore from "@/store/ThemeStore";
/**
 * 邮件编辑器核心类（重构版）
 *
 * 主要改进：
 * 1. 使用ServiceRegistry管理所有服务和状态
 * 2. 支持多编辑器实例（每个实例有独立的ServiceRegistry）
 * 3. 职责清晰：只负责配置管理、容器解析、React渲染
 * 4. 完善的生命周期管理
 */
export class EmailEditor implements IEmailEditor {
  private config: EmailEditorConfig;
  private container: HTMLElement;
  private root: Root | null = null;
  private callbacks: EmailEditorCallbacks;
  private serviceRegistry: ServiceRegistry;
  private mounted: boolean = false;

  constructor(config: EmailEditorConfig) {
    this.config = this.mergeConfig(config);
    this.container = this.resolveContainer(config.container);
    this.callbacks = config.callbacks || {};

    // 创建独立的服务注册中心（支持多实例）
    this.serviceRegistry = new ServiceRegistry();

    // 初始化编辑器
    this.init();
  }

  /**
   * 合并默认配置
   */
  private mergeConfig(config: EmailEditorConfig): EmailEditorConfig {
    const defaultConfig: Partial<EmailEditorConfig> = {
      theme: {
        primaryColor: DEFAULT_PRIMARY_COLOR,
        secondaryColor: DEFAULT_SECONDARY_COLOR,
        height: "600px",
        width: "100%",
        showToolbar: true,
      },
      upload: {
        maxSize: DEFAULT_MAX_UPLOAD_SIZE,
        allowedTypes: [...DEFAULT_ALLOWED_IMAGE_TYPES],
      },
    };

    return {
      ...defaultConfig,
      ...config,
      theme: { ...defaultConfig.theme, ...config.theme },
      upload: { ...defaultConfig.upload, ...config.upload },
    };
  }

  /**
   * 解析容器元素
   */
  private resolveContainer(container: string | HTMLElement): HTMLElement {
    if (typeof container === "string") {
      const element = document.querySelector(container) as HTMLElement;
      if (!element) {
        throw new Error(`Container element not found: ${container}`);
      }
      return element;
    }
    return container;
  }

  /**
   * 初始化编辑器
   */
  private init(): void {
    try {
      if (typeof window === "undefined" || !this.container) {
        throw new Error("EmailEditor requires a browser environment");
      }

      // 创建React根节点
      this.root = createRoot(this.container);

      // 渲染编辑器组件，传递ServiceRegistry
      const editorProps = {
        config: this.config,
        serviceRegistry: this.serviceRegistry,
        initialTemplate: this.config.defaultTemplate || {
          id: "default",
          name: "Default Template",
          content: "[]",
        },
        onTemplateChange: (template: any) => {
          if (this.callbacks.onContentChange) {
            this.callbacks.onContentChange(template.content || "[]", template);
          }
        },
        onSave: () => {
          if (this.callbacks.onSave) {
            const snapshot = this.serviceRegistry.getDocumentService().getSnapshot();
            this.callbacks.onSave({
              id: snapshot.components ? "current" : "default",
              name: "Current Template",
              content: JSON.stringify(snapshot),
            });
          }
        },
        onPreview: () => {
          if (this.callbacks.onPreview) {
            const snapshot = this.serviceRegistry.getDocumentService().getSnapshot();
            this.callbacks.onPreview({
              id: "preview",
              name: "Preview Template",
              content: JSON.stringify(snapshot),
            });
          }
        },
        onError: (error: Error) => this.handleError(error),
      };

      const editorElement = React.createElement(EmailEditorComponent, editorProps);
      this.root.render(editorElement);
      this.mounted = true;
    } catch (error) {
      this.handleError(error as Error);
    }
  }

  /**
   * 处理错误
   */
  private handleError(error: Error): void {
    console.error("EmailEditor Error:", error);
    if (this.callbacks.onError) {
      this.callbacks.onError(error);
    }
  }

  // ========== 公共API方法 ==========

  /**
   * 获取文档服务（供外部使用）
   */
  getDocumentService() {
    return this.serviceRegistry.getDocumentService();
  }

  /**
   * 获取历史服务（供外部使用）
   */
  getHistoryService() {
    return this.serviceRegistry.getHistoryService();
  }

  /**
   * 获取编辑器服务（供外部使用）
   */
  getEditorService() {
    return this.serviceRegistry.getEditorService();
  }

  /**
   * 获取当前文档快照
   */
  getSnapshot() {
    return this.serviceRegistry.getDocumentService().getSnapshot();
  }

  /**
   * 从快照恢复文档
   */
  restoreSnapshot(snapshot: any) {
    this.serviceRegistry.getDocumentService().restoreFromSnapshot(snapshot);
  }

  /**
   * 撤销
   */
  undo(): boolean {
    return this.serviceRegistry.getHistoryService().undo();
  }

  /**
   * 重做
   */
  redo(): boolean {
    return this.serviceRegistry.getHistoryService().redo();
  }

  /**
   * 检查是否已挂载
   */
  isMounted(): boolean {
    return this.mounted;
  }

  /**
   * 销毁编辑器实例（卸载 React 组件）
   */
  destroy(): void {
    if (this.root) {
      this.root.unmount();
      this.root = null;
    }
    this.mounted = false;
  }

  /**
   * 重置编辑器状态（清空文档、历史记录和 UI 状态）
   * 注意：由于使用全局单例 Store，此操作会影响所有编辑器实例
   */
  reset(): void {
    const documentService = this.serviceRegistry.getDocumentService();
    const historyService = this.serviceRegistry.getHistoryService();
    const editorService = this.serviceRegistry.getEditorService();

    // 清空文档数据
    documentService.clear();
    // 清空历史记录
    historyService.clear();
    // 重置 UI 状态
    editorService.resetUIState();
  }
}
