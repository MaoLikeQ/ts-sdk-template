import React, { useState, useCallback, useEffect } from "react";
import { Box, ThemeProvider, createTheme } from "@/common/mui";
import { EmailEditorConfig, EmailTemplate } from "../types/email-editor";
import { EditorArea } from "./EditorArea";
import { ControlPanel } from "./ControlPanel";
import { DragDropProvider, useDragDropContext } from "@/contexts/DragDropContext";
import { VisualCanvas } from "@/components/VisualEditor/VisualCanvas";
import { ComponentInstance } from "@/types/drag-drop";
import { convertEmailComponentToInstance, createDefaultComponents } from "@/utils/componentConverter";
import { exportReactEmail, previewReactEmail, ReactEmailExportConfig } from "@/utils/reactEmailExporter";
import { loadFromJSON, loadFromTemplate } from "@/utils/reactEmailLoader";
import { EmailComponent } from "@/components/ControlPanel/types";
import { PropsEditor } from "@/components/VisualEditor/PropsEditor";
import { EditorToolbar } from "@/components/VisualEditor/EditorToolbar";
import { EditorErrorBoundary } from "@/components/VisualEditor/ErrorBoundary";

interface EmailEditorProps {
  config: EmailEditorConfig;
  initialTemplate: EmailTemplate;
  onTemplateChange: (template: EmailTemplate) => void;
  onSave: () => void;
  onPreview: () => void;
  onError: (error: Error) => void;
}

/**
 * 邮件编辑器内部组件（已在DragDropProvider内部）
 */
const EmailEditorInner: React.FC<EmailEditorProps> = ({
  config,
  initialTemplate,
  onTemplateChange,
  onSave,
  onPreview,
  onError,
}) => {
  const { canvasState, updateComponents, selectComponent } = useDragDropContext();
  const [currentTemplate, setCurrentTemplate] = useState<EmailTemplate>(initialTemplate);
  const [components, setComponents] = useState<ComponentInstance[]>([]);
  const [selectedComponentId, setSelectedComponentId] = useState<string>();
  const [showPropsEditor, setShowPropsEditor] = useState(false);
  const [editingComponent, setEditingComponent] = useState<ComponentInstance | null>(null);

  // 创建自定义主题
  const editorTheme = createTheme({
    palette: {
      primary: {
        main: config.theme?.primaryColor || "#49ab4d",
      },
      secondary: {
        main: config.theme?.secondaryColor || "#66bb6a",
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

  // 初始化完成后，DragDropContext会提供组件状态

  // 同步DragDropContext的组件状态到本地状态（用于模板保存）
  useEffect(() => {
    setComponents(canvasState.components);
    setSelectedComponentId(canvasState.selectedComponentId);
  }, [canvasState.components, canvasState.selectedComponentId]);

  // 添加组件
  const handleComponentAdd = useCallback(
    (component: EmailComponent, targetId?: string, index: number = 0) => {
      const newInstance = convertEmailComponentToInstance(component, targetId, index);

      const newComponents = targetId
        ? addComponentToContainer(canvasState.components, newInstance, targetId, index)
        : [...canvasState.components.slice(0, index), newInstance, ...canvasState.components.slice(index)];

      updateComponents(newComponents);
    },
    [canvasState.components, updateComponents]
  );

  // 更新组件属性
  const handleComponentUpdate = useCallback(
    (componentId: string, newProps: Record<string, any>) => {
      const newComponents = updateComponentProps(canvasState.components, componentId, newProps);
      updateComponents(newComponents);
    },
    [canvasState.components, updateComponents]
  );

  // 删除组件
  const handleComponentDelete = useCallback(
    (componentId: string) => {
      const newComponents = deleteComponent(canvasState.components, componentId);
      updateComponents(newComponents);

      // 清除选中状态
      if (selectedComponentId === componentId) {
        setSelectedComponentId(undefined);
      }
    },
    [canvasState.components, updateComponents, selectedComponentId]
  );

  // 导出邮件HTML
  const handleExportEmail = useCallback(
    async (format: "html" | "json" | "both" = "both") => {
      try {
        const exportConfig: ReactEmailExportConfig = {
          title: currentTemplate.name || "邮件标题",
          previewText: "请查看此邮件的内容",
          pretty: true,
        };

        const result = await exportReactEmail(components, exportConfig);

        switch (format) {
          case "html":
            return result.html;
          case "json":
            return result.json;
          case "both":
            return result;
          default:
            return result;
        }
      } catch (error) {
        console.error("导出邮件失败:", error);
        onError(error as Error);
        throw error;
      }
    },
    [components, currentTemplate, onError]
  );

  // 预览邮件
  const handlePreviewEmail = useCallback(() => {
    try {
      const previewHTML = previewReactEmail(components, {
        title: currentTemplate.name || "邮件预览",
        previewText: "这是邮件预览",
      });

      // 在新窗口中打开预览
      const previewWindow = window.open("", "_blank");
      if (previewWindow) {
        previewWindow.document.write(previewHTML);
        previewWindow.document.close();
      }

      return previewHTML;
    } catch (error) {
      console.error("预览邮件失败:", error);
      onError(error as Error);
      throw error;
    }
  }, [components, currentTemplate, onError]);

  // 导入邮件
  const handleImportEmail = useCallback(
    (data: string | object) => {
      try {
        const loadResult = loadFromJSON(data, {
          autoFix: true,
          strict: false,
        });

        if (loadResult.success) {
          setComponents(loadResult.components);

          // 更新模板内容（保存 JSON 格式）
          const updatedTemplate: EmailTemplate = {
            ...currentTemplate,
            content: JSON.stringify(loadResult.components),
            updatedAt: new Date(),
          };
          setCurrentTemplate(updatedTemplate);
          onTemplateChange(updatedTemplate);

          // 显示警告
          if (loadResult.warnings.length > 0) {
            console.warn("导入警告:", loadResult.warnings);
            // 可以通过回调函数显示给用户
          }

          return loadResult;
        } else {
          throw new Error("导入数据失败");
        }
      } catch (error) {
        console.error("导入邮件失败:", error);
        onError(error as Error);
        throw error;
      }
    },
    [currentTemplate, onTemplateChange, onError]
  );

  // 处理组件编辑
  const handleComponentEdit = useCallback(
    (componentId: string) => {
      const component = findComponentById(canvasState.components, componentId);
      if (component) {
        setEditingComponent(component);
        setShowPropsEditor(true);
      }
    },
    [canvasState.components]
  );

  // 监听组件变化，更新模板内容
  useEffect(() => {
    if (components.length > 0) {
      // 将组件状态序列化为JSON保存
      const updatedTemplate: EmailTemplate = {
        ...currentTemplate,
        content: JSON.stringify(components),
        updatedAt: new Date(),
      };
      setCurrentTemplate(updatedTemplate);
      onTemplateChange(updatedTemplate);
    }
  }, [components, currentTemplate.id, currentTemplate.name, onTemplateChange]);

  // 暴露方法到全局（可选，便于调试）
  useEffect(() => {
    if (typeof window !== "undefined") {
      (window as any).emailEditor = {
        export: handleExportEmail,
        preview: handlePreviewEmail,
        import: handleImportEmail,
        getComponents: () => components,
      };
    }
  }, [handleExportEmail, handlePreviewEmail, handleImportEmail, components]);

  // 辅助函数：向容器中添加组件
  function addComponentToContainer(
    components: ComponentInstance[],
    newComponent: ComponentInstance,
    containerId: string,
    index: number
  ): ComponentInstance[] {
    return components.map((component) => {
      if (component.id === containerId && component.isContainer) {
        const newChildren = [...(component.children || [])];
        newChildren.splice(index, 0, { ...newComponent, parentId: containerId });
        return { ...component, children: newChildren };
      } else if (component.children) {
        return {
          ...component,
          children: addComponentToContainer(component.children, newComponent, containerId, index),
        };
      }
      return component;
    });
  }

  // 辅助函数：更新组件属性
  function updateComponentProps(
    components: ComponentInstance[],
    componentId: string,
    newProps: Record<string, any>
  ): ComponentInstance[] {
    return components.map((component) => {
      if (component.id === componentId) {
        return { ...component, props: { ...component.props, ...newProps } };
      } else if (component.children) {
        return {
          ...component,
          children: updateComponentProps(component.children, componentId, newProps),
        };
      }
      return component;
    });
  }

  // 辅助函数：删除组件
  function deleteComponent(components: ComponentInstance[], componentId: string): ComponentInstance[] {
    return components
      .filter((component) => component.id !== componentId)
      .map((component) => {
        if (component.children) {
          return {
            ...component,
            children: deleteComponent(component.children, componentId),
          };
        }
        return component;
      });
  }

  // 辅助函数：根据ID查找组件
  function findComponentById(components: ComponentInstance[], componentId: string): ComponentInstance | null {
    for (const component of components) {
      if (component.id === componentId) {
        return component;
      }
      if (component.children) {
        const found = findComponentById(component.children, componentId);
        if (found) return found;
      }
    }
    return null;
  }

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
            <ControlPanel
              template={currentTemplate}
              onTemplateChange={handleTemplateChange}
              onSave={handleSave}
              onPreview={handlePreviewEmail}
              uploadConfig={config.upload}
              onExportHTML={async () => (await handleExportEmail("html")) as string}
              onExportJSON={async () => (await handleExportEmail("json")) as string}
              onImportJSON={handleImportEmail}
            />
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
            {/* 工具栏 */}
            <EditorToolbar
              selectedComponentId={selectedComponentId}
              onPreview={handlePreviewEmail}
              onSave={handleSave}
              onDelete={handleComponentDelete}
              onSettings={() => console.log("Settings clicked")}
            />

            {/* 主编辑区域 */}
            <Box sx={{ flex: 1, display: "flex", overflow: "hidden" }}>
              {/* 可视化画布 */}
              <Box sx={{ flex: 1 }}>
                <VisualCanvas
                  onComponentAdd={handleComponentAdd}
                  onComponentUpdate={handleComponentUpdate}
                  onComponentDelete={handleComponentDelete}
                  onComponentSelect={selectComponent}
                  onComponentEdit={handleComponentEdit}
                />
              </Box>

              {/* 属性编辑面板 */}
              {showPropsEditor && (
                <Box sx={{ width: 320, borderLeft: "1px solid #e0e0e0" }}>
                  <PropsEditor
                    component={editingComponent}
                    onPropsChange={handleComponentUpdate}
                    onClose={() => {
                      setShowPropsEditor(false);
                      setEditingComponent(null);
                    }}
                  />
                </Box>
              )}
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
export const EmailEditorComponent: React.FC<EmailEditorProps> = (props) => {
  // 从初始模板加载组件或使用默认组件
  const [initialComponents, setInitialComponents] = useState<ComponentInstance[]>([]);

  useEffect(() => {
    if (props.initialTemplate.content) {
      // 尝试从现有模板加载
      const loadResult = loadFromTemplate(props.initialTemplate.content, {
        autoFix: true,
        strict: false,
      });

      if (loadResult.success && loadResult.components.length > 0) {
        setInitialComponents(loadResult.components);
      } else {
        // 如果加载失败，使用默认组件
        setInitialComponents(createDefaultComponents());
      }
    } else {
      // 如果没有模板内容，使用默认组件
      setInitialComponents(createDefaultComponents());
    }
  }, [props.initialTemplate]);

  return (
    <DragDropProvider initialComponents={initialComponents}>
      <EmailEditorInner {...props} />
    </DragDropProvider>
  );
};
