import React from "react";
import { createRoot } from "react-dom/client";
import { EmailEditorConfig, IEmailEditor, EmailEditorCallbacks } from "@/types/EmailEditor";
import { EmailEditorComponent } from "@/components/EmailEditorComponent";

/**
 * 邮件编辑器核心类
 */
export class EmailEditor implements IEmailEditor {
  private config: EmailEditorConfig;
  private container: HTMLElement;
  private root: any;
  private callbacks: EmailEditorCallbacks;

  constructor(config: EmailEditorConfig) {
    this.config = this.mergeConfig(config);
    this.container = this.resolveContainer(config.container);
    this.callbacks = config.callbacks || {};
    this.init();
  }

  /**
   * 合并默认配置
   */
  private mergeConfig(config: EmailEditorConfig): EmailEditorConfig {
    const defaultConfig: Partial<EmailEditorConfig> = {
      theme: {
        primaryColor: "#1976d2",
        secondaryColor: "#dc004e",
        height: "600px",
        width: "100%",
        showToolbar: true,
      },
      upload: {
        maxSize: 5 * 1024 * 1024, // 5MB
        allowedTypes: ["image/jpeg", "image/png", "image/gif", "image/webp"],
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
      // 创建React根节点
      if (typeof window !== "undefined" && this.container) {
        this.root = createRoot(this.container);
        // 渲染编辑器组件，传递必要的props
        const editorProps = {
          config: this.config,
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
              this.callbacks.onSave(
                this.config.defaultTemplate || {
                  id: "default",
                  name: "Default Template",
                  content: "[]",
                }
              );
            }
          },
          onPreview: () => {
            if (this.callbacks.onPreview) {
              this.callbacks.onPreview(
                this.config.defaultTemplate || {
                  id: "default",
                  name: "Default Template",
                  content: "[]",
                }
              );
            }
          },
          onError: (error: Error) => this.handleError(error),
        };

        const editorElement = React.createElement(EmailEditorComponent, editorProps);
        this.root.render(editorElement);
      }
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
}
