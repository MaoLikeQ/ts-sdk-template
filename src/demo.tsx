import React from 'react';
import { createRoot } from 'react-dom/client';
import { EmailEditor, EmailEditorConfig } from './main';

// 创建演示页面
const Demo: React.FC = () => {
  React.useEffect(() => {
    // 邮件编辑器配置
    const config: EmailEditorConfig = {
      container: '#email-editor-demo',
      baseURL: 'https://api.example.com/upload',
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
      callbacks: {
        onContentChange: (content, template) => {
          console.log('内容变化:', { content: content.length, template });
        },
        onSave: (template) => {
          console.log('保存模板:', template);
          alert(`模板"${template.name}"已保存！`);
        },
        onPreview: (template) => {
          console.log('预览模板:', template);
          // 打开新窗口显示预览
          const previewWindow = window.open('', '_blank');
          if (previewWindow) {
            previewWindow.document.write(`
              <!DOCTYPE html>
              <html>
                <head>
                  <title>邮件预览 - ${template.name}</title>
                  <meta charset="utf-8">
                  <meta name="viewport" content="width=device-width, initial-scale=1">
                </head>
                <body style="margin: 0; padding: 20px; background: #f5f5f5;">
                  <div style="max-width: 600px; margin: 0 auto; background: white; box-shadow: 0 0 10px rgba(0,0,0,0.1);">
                    ${template.content}
                  </div>
                </body>
              </html>
            `);
            previewWindow.document.close();
          }
        },
        onError: (error) => {
          console.error('编辑器错误:', error);
          alert(`发生错误: ${error.message}`);
        },
      },
    };

    // 创建编辑器实例
    const editor = new EmailEditor(config);

    // 演示设置自定义模板
    setTimeout(() => {
      console.log('编辑器已初始化，当前模板:', editor.getTemplate());
    }, 1000);

    // 清理函数
    return () => {
      editor.destroy();
    };
  }, []);

  return null; // EmailEditor 会直接渲染到指定的容器中
};

const container = document.getElementById('email-editor-demo');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <Demo />
    </React.StrictMode>
  );
} else {
  console.error('找不到容器元素 #email-editor-demo');
}