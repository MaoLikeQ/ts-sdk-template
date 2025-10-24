import React from "react";
import { Box, ThemeProvider, createTheme } from "@/common/mui";
import { EmailEditorConfig, EmailTemplate } from "../types/EmailEditor";
import { ServiceRegistry } from "@/services/ServiceRegistry";
import { ServiceProvider } from "@/contexts/ServiceContext";

import { ControlPanel } from "./ControlPanel";
import { VisualCanvas } from "@/components/VisualEditor/VisualCanvas";
import { EditorErrorBoundary } from "@/components/VisualEditor/ErrorBoundary";
import { HTML5Backend } from "react-dnd-html5-backend";
import { DndProvider } from "react-dnd";

interface EmailEditorProps {
  config: EmailEditorConfig;
  serviceRegistry: ServiceRegistry;
  initialTemplate: EmailTemplate;
  onTemplateChange: (template: EmailTemplate) => void;
  onSave: () => void;
  onPreview: () => void;
  onError: (error: Error) => void;
}

/**
 * 邮件编辑器内部组件（已在DragDropProvider内部）
 */
const EmailEditorInner: React.FC<Omit<EmailEditorProps, 'serviceRegistry'>> = ({ config }) => {
  // 创建自定义主题
  const editorTheme = createTheme({
    // palette: {
    //   primary: {
    //     main: config?.theme?.primaryColor || "#49ab4d",
    //   },
    //   secondary: {
    //     main: config?.theme?.secondaryColor || "#66bb6a",
    //   },
    // },
  });
  // 移除了findComponentById函数，不再需要
  const containerStyle = {
    width: "100%",
    height: "100%",
    display: "flex",
    borderRadius: "8px",
    overflow: "auto",
    backgroundColor: "#f5f5f5",
  };

  return (
    <EditorErrorBoundary>
      <ThemeProvider theme={editorTheme}>
        <Box sx={containerStyle}>
          {/* 左侧操作区域 */}
          <Box
            sx={{
              width: "380px",
              display: "flex",
              flexDirection: "column",
              backgroundColor: "white",
              borderRight: "1px solid #e0e0e0",
              overflow: "auto",
              minWidth: 380, // 确保最小宽度
            }}>
            <ControlPanel />
          </Box>

          {/* 右侧编辑区域 */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              backgroundColor: "#f5f5f5",
              overflow: "hidden",
              minWidth: 0,
            }}>
            {/* 主编辑区域 */}
            <Box sx={{ flex: 1, display: "flex", overflow: "hidden" }}>
              {/* 可视化画布 */}
              <Box sx={{ flex: 1 }}>
                <VisualCanvas />
              </Box>
            </Box>
          </Box>
        </Box>
      </ThemeProvider>
    </EditorErrorBoundary>
  );
};

/**
 * 邮件编辑器主组件（外部包装器）
 */
export const EmailEditorComponent: React.FC<EmailEditorProps> = ({ serviceRegistry, ...props }) => {
  return (
    <DndProvider backend={HTML5Backend}>
      <ServiceProvider serviceRegistry={serviceRegistry}>
        <EmailEditorInner {...props} />
      </ServiceProvider>
    </DndProvider>
  );
};
