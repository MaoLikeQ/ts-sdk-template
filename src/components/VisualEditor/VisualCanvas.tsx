import React, { useCallback } from "react";
import { Box, Button } from "@/common/mui";
import { Row } from "@react-email/components";
import { ComponentInstance, DraggedEmailComponent, DropResult } from "@/types/drag-drop";
import { EmailComponent } from "@/components/ControlPanel/types";
import { useDragDropContext } from "@/contexts/DragDropContext";
import { DropZone } from "@/components/DragDrop/DropZone";
import { ComponentRenderer } from "./ComponentRenderer";
import { LayoutRowRenderer } from "./LayoutRowRenderer";

interface VisualCanvasProps {
  onComponentAdd: (component: EmailComponent, targetId?: string, index?: number) => void;
  onComponentUpdate: (id: string, props: Record<string, any>) => void;
  onComponentDelete: (id: string) => void;
  onComponentSelect: (id?: string) => void;
  onComponentEdit?: (id: string) => void;
}

export const VisualCanvas: React.FC<VisualCanvasProps> = ({
  onComponentAdd,
  onComponentUpdate: _onComponentUpdate,
  onComponentDelete,
  onComponentSelect,
  onComponentEdit,
}) => {
  const { canvasState } = useDragDropContext();
  const { components, selectedComponentId } = canvasState;

  // 处理组件拖放
  const handleComponentDrop = useCallback(
    (item: DraggedEmailComponent, dropResult: DropResult) => {
      const { targetContainerId, targetIndex } = dropResult;

      // 如果画布为空且拖拽的不是布局组件，自动包装在行中
      if (
        components.length === 0 &&
        !targetContainerId &&
        !["Row", "Column", "Container", "Section"].includes(item.component.reactEmailComponent || "")
      ) {
        // 创建一个行容器来包装组件
        const wrappedComponent = {
          ...item.component,
          name: `${item.component.name} (占满一行)`,
        };

        // 先添加行，再添加组件到行中
        onComponentAdd(
          {
            name: "行",
            icon: "📏",
            category: "layout",
            reactEmailComponent: "Row",
            component: (
              <Row style={{ margin: "20px 0" }}>
                <span></span>
              </Row>
            ),
          },
          undefined,
          0
        );

        // 延迟添加组件到行中（需要等行创建完成）
        setTimeout(() => {
          onComponentAdd(wrappedComponent, undefined, 1);
        }, 100);

        return;
      }

      onComponentAdd(item.component, targetContainerId, targetIndex);
    },
    [onComponentAdd, components.length]
  );

  // 递归渲染组件树
  const renderComponentTree = (componentList: ComponentInstance[], containerId?: string) => {
    return componentList.map((component, index) => {
      const isSelected = component.id === selectedComponentId;

      // Row组件特殊处理 - 使用增强的布局渲染器
      if (component.componentType === "Row") {
        return (
          <React.Fragment key={component.id}>
            {/* Row前的拖放区域 */}
            <DropZone
              onDrop={handleComponentDrop}
              containerId={containerId}
              index={index}
              minHeight={20}
            />

            <LayoutRowRenderer
              instance={component}
              isSelected={isSelected}
              onSelect={onComponentSelect}
              onDelete={onComponentDelete}
              onEdit={onComponentEdit || ((id) => console.log("Edit component:", id))}
              onComponentDrop={handleComponentDrop}
              renderComponentTree={renderComponentTree}
            />
          </React.Fragment>
        );
      }

      // 如果是容器组件，需要递归渲染子组件
      if (component.isContainer && component.children) {
        return (
          <React.Fragment key={component.id}>
            {/* 容器前的拖放区域 */}
            <DropZone
              onDrop={handleComponentDrop}
              containerId={containerId}
              index={index}
              minHeight={20}
            />

            <ComponentRenderer
              instance={component}
              isSelected={isSelected}
              onSelect={onComponentSelect}
              onDelete={onComponentDelete}
              onEdit={onComponentEdit || ((id) => console.log("Edit component:", id))}>
              {/* 容器内部的拖放区域和子组件 */}
              <Box sx={{ position: "relative", minHeight: 100 }}>
                {component.children.length === 0 ? (
                  <DropZone
                    onDrop={(item, result) =>
                      handleComponentDrop(item, {
                        ...result,
                        targetContainerId: component.id,
                        targetIndex: 0,
                      })
                    }
                    containerId={component.id}
                    index={0}
                    placeholder={`拖拽组件到${component.name}内部`}
                  />
                ) : (
                  <>
                    {renderComponentTree(component.children, component.id)}
                    {/* 容器末尾的拖放区域 */}
                    <DropZone
                      onDrop={(item, result) =>
                        handleComponentDrop(item, {
                          ...result,
                          targetContainerId: component.id,
                          targetIndex: component.children!.length,
                        })
                      }
                      containerId={component.id}
                      index={component.children.length}
                      minHeight={20}
                    />
                  </>
                )}
              </Box>
            </ComponentRenderer>
          </React.Fragment>
        );
      }

      // 普通组件渲染
      return (
        <React.Fragment key={component.id}>
          {/* 组件前的拖放区域 */}
          <DropZone
            onDrop={handleComponentDrop}
            containerId={containerId}
            index={index}
            minHeight={20}
          />

          <ComponentRenderer
            instance={component}
            isSelected={isSelected}
            onSelect={onComponentSelect}
            onDelete={onComponentDelete}
            onEdit={onComponentEdit || ((id) => console.log("Edit component:", id))}
          />
        </React.Fragment>
      );
    });
  };

  return (
    <Box
      onClick={() => onComponentSelect(undefined)}
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        // 保留原有的背景样式
        backgroundColor: "rgba(0, 0, 0, 0.75)",
        backgroundImage: `
          linear-gradient(45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, 0.05) 75%),
          linear-gradient(45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, 0.05) 75%)
        `,
        backgroundSize: "20px 20px",
        backgroundPosition: "0 0, 10px 10px",
        overflow: "auto",
        p: 3,
      }}>
      {/* 邮件容器 - 移除padding和滚动条 */}
      <Box
        sx={{
          maxWidth: "600px",
          width: "100%",
          minHeight: "400px",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          boxShadow: "0 12px 40px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          overflow: "visible",
          position: "relative",
          "& img": {
            maxWidth: "100%",
            height: "auto",
          },
          "& *": {
            maxWidth: "100%",
          },
          // 添加内容区域的微光效果
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
          },
        }}>
        {components.length === 0 ? (
          // 简约空画布状态
          <DropZone
            onDrop={handleComponentDrop}
            index={0}
            placeholder="从左侧拖拽组件开始编辑邮件"
          />
        ) : (
          // 渲染组件列表
          <Box>{renderComponentTree(components)}</Box>
        )}
      </Box>
    </Box>
  );
};
