import React, { useState, useRef } from "react";
import { useSnapshot } from "valtio";
import { useDrop } from "react-dnd";
import { useDocumentStore, useUIStore, useDocumentService, useHistoryService } from "@/contexts/ServiceContext";
import ComponentMap from "../EmailElement";
import { Box } from "@/common/mui";
import { ComponentToolbar } from "./ComponentToolbar";
import { ComponentContextMenu, ContextMenuPosition } from "./ComponentContextMenu";
import { InsertionIndicator } from "./InsertionIndicator";
import { DragItemType } from "@/types/dragDrop";

interface ComponentRendererProps {
  /** 组件ID */
  id: string;
}

/**
 * 组件渲染器
 */
export const ComponentRenderer: React.FC<ComponentRendererProps> = React.memo(({ id }) => {
  // 使用新的Store Hooks
  const documentStore = useDocumentStore();
  const uiStore = useUIStore();
  const documentService = useDocumentService();
  const historyService = useHistoryService();

  const { components, rootComponentIds } = useSnapshot(documentStore);
  const { selectedComponentId, hoverComponentId, mode, isSettingPanelOpen } = useSnapshot(uiStore);

  const component = components[id];
  const isSelected = selectedComponentId === id;
  const isHovered = hoverComponentId === id && !isSelected; // 选中时不显示hover效果
  const isEditMode = mode === "edit";
  
  // 判断组件在列表中的位置
  const componentIndex = rootComponentIds.indexOf(id);
  const canMoveUp = componentIndex > 0;
  const canMoveDown = componentIndex < rootComponentIds.length - 1;

  // 右键菜单状态
  const [contextMenu, setContextMenu] = useState<ContextMenuPosition | null>(null);
  
  // 拖拽插入位置状态
  const [insertPosition, setInsertPosition] = useState<"top" | "bottom" | null>(null);
  const componentRef = useRef<HTMLDivElement>(null);

  // 拖拽检测
  const [{ isOver, canDrop }, drop] = useDrop({
    accept: DragItemType.EMAIL_COMPONENT,
    hover: (_item, monitor) => {
      if (!componentRef.current) return;
      
      const clientOffset = monitor.getClientOffset();
      if (!clientOffset) return;
      
      const hoverBoundingRect = componentRef.current.getBoundingClientRect();
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;
      
      // 判断鼠标在组件上半部分还是下半部分
      if (hoverClientY < hoverMiddleY) {
        setInsertPosition("top");
      } else {
        setInsertPosition("bottom");
      }
    },
    drop: (item: any) => {
      const { component: draggedComponent } = item;
      if (!draggedComponent || !draggedComponent.componentType) return;
      
      try {
        historyService.saveSnapshot();
        const newComponent = documentService.createComponent(draggedComponent.componentType);
        // 根据插入位置决定索引
        const insertIndex = insertPosition === "top" ? componentIndex : componentIndex + 1;
        documentService.addComponent(newComponent, undefined, insertIndex);
      } catch (error) {
        console.error("插入组件失败:", error);
      }
      
      setInsertPosition(null);
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });
  
  // 合并refs
  const setRefs = (element: HTMLDivElement | null) => {
    componentRef.current = element;
    drop(element);
  };
  
  // 当不再hover时清除插入位置
  React.useEffect(() => {
    if (!isOver) {
      setInsertPosition(null);
    }
  }, [isOver]);

  if (!component) {
    return null;
  }
  const Component = ComponentMap[component.type];
  if (!Component) {
    return null;
  }

  // 预览模式：直接渲染组件，不添加编辑功能
  if (!isEditMode) {
    return <Component {...component.data} />;
  }

  // 处理鼠标进入事件
  const handleMouseEnter = () => {
    if (isEditMode) {
      uiStore.hoverComponentId = id;
    }
  };

  // 处理鼠标离开事件
  const handleMouseLeave = () => {
    if (isEditMode && uiStore.hoverComponentId === id) {
      uiStore.hoverComponentId = undefined;
    }
  };

  // 处理点击事件
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // 清除hover状态
    uiStore.hoverComponentId = undefined;

    const isCurrentSelected = selectedComponentId === id;

    // 如果点击的是已选中的组件
    if (isCurrentSelected) {
      // 如果设置面板已打开，不做任何处理
      if (isSettingPanelOpen) {
        return;
      }

      // 如果设置面板已关闭，重新触发选择以打开设置面板
      uiStore.selectedComponentId = undefined;
      setTimeout(() => {
        uiStore.selectedComponentId = id;
      }, 0);
    } else {
      // 选择新组件
      uiStore.selectedComponentId = id;
    }
  };

  // 工具栏操作函数
  const handleDelete = () => {
    try {
      historyService.saveSnapshot();
      documentService.removeComponent(id);
      uiStore.selectedComponentId = undefined;
      uiStore.hoverComponentId = undefined;
    } catch (error) {
      console.error("删除组件失败:", error);
    }
  };

  const handleDuplicate = () => {
    try {
      historyService.saveSnapshot();
      const newComponent = documentService.createComponent(component.type, component.data);
      documentService.addComponent(newComponent, component.parentId, componentIndex + 1);
      uiStore.selectedComponentId = newComponent.id;
    } catch (error) {
      console.error("复制组件失败:", error);
    }
  };

  const handleMoveUp = () => {
    if (!canMoveUp) return;
    try {
      historyService.saveSnapshot();
      documentService.moveComponent(id, component.parentId, componentIndex - 1);
    } catch (error) {
      console.error("上移组件失败:", error);
    }
  };

  const handleMoveDown = () => {
    if (!canMoveDown) return;
    try {
      historyService.saveSnapshot();
      documentService.moveComponent(id, component.parentId, componentIndex + 1);
    } catch (error) {
      console.error("下移组件失败:", error);
    }
  };

  const handleSettings = () => {
    uiStore.selectedComponentId = id;
  };

  // 处理右键点击
  const handleContextMenu = (e: React.MouseEvent) => {
    if (!isEditMode) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    setContextMenu(
      contextMenu === null
        ? { mouseX: e.clientX, mouseY: e.clientY }
        : null
    );
  };

  const handleCloseContextMenu = () => {
    setContextMenu(null);
  };

  // 编辑模式：添加选中和交互功能
  return (
    <>
    <Box
      ref={setRefs}
      sx={{
        position: "relative",
        display: "inline-block",
        width: "100%",
        cursor: "pointer",
        transition: "all 0.15s ease-in-out",
        
        // 默认状态：透明边框占位，避免hover时抖动
        outline: "2px solid transparent",
        outlineOffset: "2px",
        borderRadius: "4px",
        
        // 悬浮状态样式（优先级低于选中状态）
        ...(isHovered && {
          outline: "2px dashed #1976d2",
          backgroundColor: "rgba(25, 118, 210, 0.08)",
        }),
        
        // 选中状态样式（优先级最高）
        ...(isSelected && {
          outline: "2px solid #1976d2",
          ...(!isSettingPanelOpen && {
            backgroundColor: "rgba(25, 118, 210, 0.05)",
          }),
        }),
        
        // 禁用内部元素的点击事件
        "& *": {
          pointerEvents: "none",
        },
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      onContextMenu={handleContextMenu}>
      {/* 拖拽插入位置指示器 */}
      <InsertionIndicator position="top" show={isOver && canDrop && insertPosition === "top"} />
      <InsertionIndicator position="bottom" show={isOver && canDrop && insertPosition === "bottom"} />
      {/* Hover工具栏 - 只在hover或选中时显示 */}
      {(isHovered || isSelected) && (
        <ComponentToolbar
          componentId={id}
          canMoveUp={canMoveUp}
          canMoveDown={canMoveDown}
          onDelete={handleDelete}
          onDuplicate={handleDuplicate}
          onMoveUp={handleMoveUp}
          onMoveDown={handleMoveDown}
          onSettings={handleSettings}
        />
      )}
      
      <Component
        {...component.data}
        // 在编辑模式下移除原有的点击事件和链接
        onClick={undefined}
        href={undefined}
      />
    </Box>
    
    {/* 右键菜单 */}
    <ComponentContextMenu
      position={contextMenu}
      onClose={handleCloseContextMenu}
      canMoveUp={canMoveUp}
      canMoveDown={canMoveDown}
      onDelete={handleDelete}
      onDuplicate={handleDuplicate}
      onMoveUp={handleMoveUp}
      onMoveDown={handleMoveDown}
      onSettings={handleSettings}
    />
    </>
  );
});
