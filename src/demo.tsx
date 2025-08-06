import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { EmailEditor, type EmailEditorConfig } from "./main";

// 创建演示页面
const Demo: React.FC = () => {
  React.useEffect(() => {
    // 邮件编辑器配置 - 增强的拖拽功能演示
    const config: EmailEditorConfig = {
      container: "#email-editor-demo",
      baseURL: "https://api.example.com/upload",
      theme: {
        primaryColor: "#007bff",
        secondaryColor: "#6c757d",
        height: "100vh",
      },
      upload: {
        maxSize: 5 * 1024 * 1024, // 5MB
        allowedTypes: ["image/jpeg", "image/png", "image/gif", "image/webp"],
      },
      defaultTemplate: {
        id: "demo-template",
        name: "拖拽编辑器演示",
        content: JSON.stringify([
          {
            id: "welcome-container",
            name: "Container",
            componentType: "Container",
            props: {
              style: {
                maxWidth: "600px",
                margin: "0 auto",
                padding: "20px",
                backgroundColor: "#ffffff",
              },
            },
            isContainer: true,
            children: [
              {
                id: "welcome-heading",
                name: "Heading",
                componentType: "Heading",
                props: {
                  children: "🎉 欢迎使用拖拽邮件编辑器！",
                  as: "h1",
                  style: {
                    color: "#007bff",
                    fontSize: "28px",
                    textAlign: "center",
                    margin: "0 0 20px 0",
                  },
                },
                isContainer: false,
              },
              {
                id: "welcome-text",
                name: "Text",
                componentType: "Text",
                props: {
                  children:
                    "这是一个功能完整的拖拽式邮件编辑器演示。您可以：\n\n• 从左侧面板拖拽组件到编辑区域\n• 点击组件进行选中和编辑\n• 使用工具栏进行撤销、重做等操作\n• 导出HTML或JSON格式\n• 实时预览邮件效果",
                  style: {
                    color: "#666666",
                    fontSize: "16px",
                    lineHeight: "1.6",
                    whiteSpace: "pre-line",
                  },
                },
                isContainer: false,
              },
            ],
          },
        ]),
      },
      callbacks: {
        onContentChange: (content, template) => {
          console.log("📝 内容变化:", {
            contentLength: content.length,
            templateName: template.name,
            timestamp: new Date().toISOString(),
          });
        },
        onSave: (template) => {
          console.log("💾 保存模板:", template);
          alert(
            `✅ 模板"${template.name}"已保存！\n\n包含 ${template.content ? JSON.parse(template.content).length : 0} 个组件`
          );
        },
        onPreview: (template) => {
          console.log("👁️ 预览模板:", template);
          // 打开新窗口显示预览
          const previewWindow = window.open("", "_blank");
          if (previewWindow) {
            previewWindow.document.write(`
              <!DOCTYPE html>
              <html>
                <head>
                  <title>📧 邮件预览 - ${template.name}</title>
                  <meta charset="utf-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1">
                  <style>
                    body {
                      margin: 0;
                      padding: 20px;
                      background: #f5f5f5;
                      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
                    }
                    .email-container {
                      max-width: 600px;
                      margin: 0 auto;
                      background: white;
                      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                      border-radius: 8px;
                      overflow: hidden;
                    }
                    .header {
                      background: #007bff;
                      color: white;
                      padding: 20px;
                      text-align: center;
                    }
                  </style>
                </head>
                <body>
                  <div class="header">
                    <h1>📧 邮件预览</h1>
                    <p>模板: ${template.name}</p>
                  </div>
                  <div class="email-container">
                    ${template.content || '<p style="padding: 20px; text-align: center; color: #999;">暂无内容</p>'}
                  </div>
                  <div style="text-align: center; margin-top: 20px; color: #666; font-size: 14px;">
                    <p>🚀 由拖拽邮件编辑器生成</p>
                  </div>
                </body>
              </html>
            `);
            previewWindow.document.close();
          }
        },
        onError: (error) => {
          console.error("❌ 编辑器错误:", error);
          alert(`⚠️ 发生错误: ${error.message}\n\n请查看控制台获取详细信息`);
        },
      },
    };

    // 创建编辑器实例
    const editor = new EmailEditor(config);

    // 演示功能介绍
    setTimeout(() => {
      console.log(
        `
🎯 拖拽邮件编辑器演示已启动！

📋 功能特性:
• ✨ 可视化拖拽编辑
• 🎨 丰富的组件库
• 🔧 实时属性编辑
• 📱 响应式设计
• 💾 导出/导入功能
• 🔄 撤销/重做操作
• 🎯 错误边界保护

🚀 开始使用:
1. 从左侧面板拖拽组件到编辑区域
2. 点击组件进行选中和编辑
3. 使用顶部工具栏进行各种操作
4. 通过底部工具栏导出或导入模板

当前模板:`,
        editor.getTemplate()
      );
    }, 1000);

    // 清理函数
    return () => {
      editor.destroy();
    };
  }, []);

  return null; // EmailEditor 会直接渲染到指定的容器中
};

// 渲染演示应用
createRoot(document.getElementById("email-editor-demo")!).render(
  <StrictMode>
    <Demo />
  </StrictMode>
);
