import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  EmailEditorConfig,
  EmailTemplate,
  IEmailEditor,
  EmailEditorTheme,
  UploadConfig,
  EmailEditorCallbacks,
} from '@/types/email-editor';
import {  EmailEditorComponent } from '@/components/EmailEditorComponent';

/**
 * 邮件编辑器核心类
 */
export class EmailEditor implements IEmailEditor {
  private config: EmailEditorConfig;
  private container: HTMLElement;
  private root: any;
  private currentTemplate: EmailTemplate;
  private callbacks: EmailEditorCallbacks;

  constructor(config: EmailEditorConfig) {
    this.config = this.mergeConfig(config);
    this.container = this.resolveContainer(config.container);
    this.currentTemplate = config.defaultTemplate || this.getDefaultTemplate();
    this.callbacks = config.callbacks || {};
    
    this.init();
  }

  /**
   * 合并默认配置
   */
  private mergeConfig(config: EmailEditorConfig): EmailEditorConfig {
    const defaultConfig: Partial<EmailEditorConfig> = {
      theme: {
        primaryColor: '#1976d2',
        secondaryColor: '#dc004e',
        height: '600px',
        width: '100%',
        showToolbar: true,
      },
      upload: {
        maxSize: 5 * 1024 * 1024, // 5MB
        allowedTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp'],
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
    if (typeof container === 'string') {
      const element = document.querySelector(container) as HTMLElement;
      if (!element) {
        throw new Error(`Container element not found: ${container}`);
      }
      return element;
    }
    return container;
  }

  /**
   * 获取默认模板
   */
  private getDefaultTemplate(): EmailTemplate {
    return {
      id: 'default',
      name: '默认模板',
      content: `
        <html>
          <body>
            <div style="max-width: 600px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif;">
              <h1 style="color: #333; text-align: center;">欢迎使用邮件编辑器</h1>
              <p style="color: #666; line-height: 1.6;">
                这是一个默认的邮件模板。您可以在左侧编辑区域修改内容，在右侧操作区域进行各种操作。
              </p>
              <div style="text-align: center; margin: 30px 0;">
                <a href="#" style="background-color: #1976d2; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">
                  点击按钮
                </a>
              </div>
            </div>
          </body>
        </html>
      `,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  /**
   * 初始化编辑器
   */
  private init(): void {
    try {
      // 创建React根节点
      if (typeof window !== 'undefined' && this.container) {
        this.root = createRoot(this.container);
        
        // 渲染编辑器组件
        const editorElement = React.createElement(EmailEditorComponent, {
          config: this.config,
          initialTemplate: this.currentTemplate,
          onTemplateChange: this.handleTemplateChange.bind(this),
          onSave: this.handleSave.bind(this),
          onPreview: this.handlePreview.bind(this),
          onError: this.handleError.bind(this),
        });
        this.root.render(editorElement);
      }
    } catch (error) {
      this.handleError(error as Error);
    }
  }

  /**
   * 处理模板变化
   */
  private handleTemplateChange(template: EmailTemplate): void {
    this.currentTemplate = template;
    if (this.callbacks.onContentChange) {
      this.callbacks.onContentChange(template.content, template);
    }
  }

  /**
   * 处理保存
   */
  private async handleSave(): Promise<void> {
    try {
      if (this.callbacks.onSave) {
        await this.callbacks.onSave(this.currentTemplate);
      }
    } catch (error) {
      this.handleError(error as Error);
    }
  }

  /**
   * 处理预览
   */
  private handlePreview(): void {
    if (this.callbacks.onPreview) {
      this.callbacks.onPreview(this.currentTemplate);
    }
  }

  /**
   * 处理错误
   */
  private handleError(error: Error): void {
    console.error('EmailEditor Error:', error);
    if (this.callbacks.onError) {
      this.callbacks.onError(error);
    }
  }

  /**
   * 获取当前模板
   */
  public getTemplate(): EmailTemplate {
    return { ...this.currentTemplate };
  }

  /**
   * 设置模板
   */
  public setTemplate(template: EmailTemplate): void {
    this.currentTemplate = template;
    // 重新渲染组件
    this.init();
  }

  /**
   * 获取HTML内容
   */
  public getHTML(): string {
    return this.currentTemplate.content;
  }

  /**
   * 设置HTML内容
   */
  public setHTML(html: string): void {
    this.currentTemplate = {
      ...this.currentTemplate,
      content: html,
      updatedAt: new Date(),
    };
    this.init();
  }

  /**
   * 保存模板
   */
  public async save(): Promise<void> {
    await this.handleSave();
  }

  /**
   * 预览模板
   */
  public preview(): void {
    this.handlePreview();
  }

  /**
   * 导出HTML
   */
  public exportHTML(): string {
    return this.currentTemplate.content;
  }

  /**
   * 销毁编辑器
   */
  public destroy(): void {
    if (this.root) {
      this.root.unmount();
      this.root = null;
    }
    if (this.container) {
      this.container.innerHTML = '';
    }
  }

  /**
   * 更新配置
   */
  public updateConfig(newConfig: Partial<EmailEditorConfig>): void {
    this.config = this.mergeConfig({ ...this.config, ...newConfig });
    this.init();
  }

  /**
   * 获取配置
   */
  public getConfig(): EmailEditorConfig {
    return { ...this.config };
  }
}