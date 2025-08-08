import React, { useState, useCallback, useEffect } from "react";
import { Box, ThemeProvider, createTheme } from "@/common/mui";
import { EmailEditorConfig, EmailTemplate } from "../types/EmailEditor";

import { ControlPanel } from "./ControlPanel";
import { DragDropProvider, useDragDropContext } from "@/contexts/DragDropContext";
import { VisualCanvas } from "@/components/VisualEditor/VisualCanvas";
import { ComponentInstance } from "@/types/DragDrop";
import { EmailComponent } from "./ControlPanel/types";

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
}) => {
  const { canvasState, updateComponents, selectComponent } = useDragDropContext();
  const [currentTemplate, setCurrentTemplate] = useState<EmailTemplate>(initialTemplate);
  const [components, setComponents] = useState<ComponentInstance[]>([]);
  const [selectedComponentId, setSelectedComponentId] = useState<string>();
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

  // 添加组件到画布
  const handleComponentAdd = useCallback(
    (component: EmailComponent, targetContainerId?: string, targetIndex?: number) => {
      console.log("添加组件:", component, targetContainerId, targetIndex);
      
      // 创建新的组件实例
      const newComponent: ComponentInstance = {
        id: `${component.componentType}-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        name: component.name,
        componentType: component.componentType,
        props: { ...component.defaultProps },
        style: {},
        children: component.isContainer ? [] : undefined,
        isContainer: component.isContainer,
        parentId: targetContainerId,
        index: targetIndex,
      };

      // 添加组件到指定位置
      const newComponents = [...canvasState.components];
      
      if (targetContainerId) {
        // 添加到指定容器
        const addToContainer = (components: ComponentInstance[]): ComponentInstance[] => {
          return components.map(comp => {
            if (comp.id === targetContainerId) {
              const updatedChildren = [...(comp.children || [])];
              if (targetIndex !== undefined) {
                updatedChildren.splice(targetIndex, 0, newComponent);
              } else {
                updatedChildren.push(newComponent);
              }
              return { ...comp, children: updatedChildren };
            } else if (comp.children) {
              return { ...comp, children: addToContainer(comp.children) };
            }
            return comp;
          });
        };
        updateComponents(addToContainer(newComponents));
      } else {
        // 添加到根级别
        if (targetIndex !== undefined) {
          newComponents.splice(targetIndex, 0, newComponent);
        } else {
          newComponents.push(newComponent);
        }
        updateComponents(newComponents);
      }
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
  // 处理组件编辑
  const handleComponentEdit = useCallback(
    (componentId: string) => {
      const component = findComponentById(canvasState.components, componentId);
      if (component) {
        setEditingComponent(component);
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

  // 全局方法暴露已移除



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
                <VisualCanvas
                  onComponentAdd={handleComponentAdd}
                  onComponentUpdate={handleComponentUpdate}
                  onComponentDelete={handleComponentDelete}
                  onComponentSelect={selectComponent}
                  onComponentEdit={handleComponentEdit}
                />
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
export const EmailEditorComponent: React.FC<EmailEditorProps> = (props) => {
  // 从初始模板加载组件或使用默认组件
  const [initialComponents] = useState<ComponentInstance[]>([]);

  useEffect(() => {
    
  }, [props.initialTemplate]);

  return (
    <DragDropProvider initialComponents={initialComponents}>
      <EmailEditorInner {...props} />
    </DragDropProvider>
  );
};
