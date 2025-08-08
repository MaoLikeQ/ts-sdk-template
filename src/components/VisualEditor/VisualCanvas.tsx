import React, { useCallback } from "react";
import { Box } from "@/common/mui";
import { ComponentInstance, DraggedEmailComponent, DropResult } from "@/types/DragDrop";
import { EmailComponent } from "../ControlPanel/types";
import { useDragDropContext } from "@/contexts/DragDropContext";
import { DropZone } from "@/components/DragDrop/DropZone";
import { ComponentRenderer } from "./ComponentRenderer";
import EmailContainer from "../EmailElement/Content/Container";

interface VisualCanvasProps {
  onComponentAdd: (component: EmailComponent, targetId?: string, index?: number) => void;
  onComponentUpdate: (id: string, props: Record<string, any>) => void;
  onComponentDelete: (id: string) => void;
  onComponentSelect: (id?: string) => void;
  onComponentEdit?: (id: string) => void;
}

/**
 * 可视化画布
 * @param onComponentAdd 添加组件
 * @param onComponentUpdate 更新组件
 * @param onComponentDelete 删除组件
 * @param onComponentSelect 选择组件
 * @param onComponentEdit 编辑组件
 */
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
      console.log("组件拖放:", item, dropResult);
      
      if (onComponentAdd) {
        // 创建新的组件实例
        onComponentAdd(item.component, dropResult.targetContainerId, dropResult.targetIndex);
      }
    },
    [onComponentAdd]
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
      <EmailContainer />
    </Box>
  );
};
