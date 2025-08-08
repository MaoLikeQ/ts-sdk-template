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
        content: JSON.stringify([]),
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
          
        },
        onError: (error) => {
          console.error("❌ 编辑器错误:", error);
          alert(`⚠️ 发生错误: ${error.message}\n\n请查看控制台获取详细信息`);
        },
      },
    };

    // 创建编辑器实例
    const editor = new EmailEditor(config);  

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
