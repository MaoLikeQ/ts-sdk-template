import React, { useState, useCallback, useEffect } from "react";
import {
  Box,
  Paper,
  Divider,
  useTheme,
  ThemeProvider,
  createTheme,
} from "@/common/mui";
import { EmailEditorConfig, EmailTemplate } from "../../types/email-editor";
import { EditorArea } from "./EditorArea";
import { ControlPanel } from "./ControlPanel";

interface EmailEditorComponentProps {
  config: EmailEditorConfig;
  initialTemplate: EmailTemplate;
  onTemplateChange: (template: EmailTemplate) => void;
  onSave: () => void;
  onPreview: () => void;
  onError: (error: Error) => void;
}

/**
 * 邮件编辑器主组件
 */
export const EmailEditorComponent: React.FC<EmailEditorComponentProps> = ({
  config,
  initialTemplate,
  onTemplateChange,
  onSave,
  onPreview,
  onError,
}) => {
  const [currentTemplate, setCurrentTemplate] = useState<EmailTemplate>(initialTemplate);
  const theme = useTheme();

  // 创建自定义主题
  const editorTheme = createTheme({
    palette: {
      primary: {
        main: config.theme?.primaryColor || "#1976d2",
      },
      secondary: {
        main: config.theme?.secondaryColor || "#dc004e",
      },
    },
  });

  // 处理模板内容变化
  const handleContentChange = useCallback(
    (content: string) => {
      const updatedTemplate: EmailTemplate = {
        ...currentTemplate,
        content,
        updatedAt: new Date(),
      };
      setCurrentTemplate(updatedTemplate);
      onTemplateChange(updatedTemplate);
    },
    [currentTemplate, onTemplateChange]
  );

  // 处理模板变化
  const handleTemplateChange = useCallback(
    (template: EmailTemplate) => {
      setCurrentTemplate(template);
      onTemplateChange(template);
    },
    [onTemplateChange]
  );

  // 处理保存
  const handleSave = useCallback(() => {
    try {
      onSave();
    } catch (error) {
      onError(error as Error);
    }
  }, [onSave, onError]);

  // 处理预览
  const handlePreview = useCallback(() => {
    try {
      onPreview();
    } catch (error) {
      onError(error as Error);
    }
  }, [onPreview, onError]);

  // 监听初始模板变化
  useEffect(() => {
    setCurrentTemplate(initialTemplate);
  }, [initialTemplate]);

  const containerStyle = {
    width: config.theme?.width || "100%",
    height: config.theme?.height || "600px",
    display: "flex",
    border: "1px solid #e0e0e0",
    borderRadius: "8px",
    overflow: "hidden",
    backgroundColor: "#f5f5f5",
  };

  return (
    <ThemeProvider theme={editorTheme}>
      <Box sx={containerStyle}>
        {/* 左侧编辑区域 */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            backgroundColor: "white",
            borderRight: "1px solid #e0e0e0",
          }}>
          <EditorArea
            template={currentTemplate}
            onContentChange={handleContentChange}
            config={config}
          />
        </Box>

        {/* 右侧操作区域 */}
        <Box
          sx={{
            width: "320px",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "white",
          }}>
          <ControlPanel
            template={currentTemplate}
            onTemplateChange={handleTemplateChange}
            onSave={handleSave}
            onPreview={handlePreview}
            uploadConfig={config.upload}
          />
        </Box>
      </Box>
    </ThemeProvider>
  );
};
