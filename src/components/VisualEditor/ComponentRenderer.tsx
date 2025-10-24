import React from "react";
import { useSnapshot } from "valtio";
import { useDocumentStore, useUIStore } from "@/contexts/ServiceContext";
import ComponentMap from "../EmailElement";
import { Box } from "@/common/mui";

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

  const { components } = useSnapshot(documentStore);
  const { selectedComponentId, hoverComponentId, mode, isSettingPanelOpen } = useSnapshot(uiStore);

  const component = components[id];
  const isSelected = selectedComponentId === id;
  const isHovered = hoverComponentId === id && !isSelected; // 选中时不显示hover效果
  const isEditMode = mode === "edit";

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

  // 编辑模式：添加选中和交互功能
  return (
    <Box
      sx={{
        position: "relative",
        display: "inline-block",
        width: "100%",
        cursor: "pointer",
        transition: "all 0.15s ease-in-out",
        
        // 悬浮状态样式（优先级低于选中状态）
        ...(isHovered && {
          outline: "2px dashed #1976d2",
          outlineOffset: "2px",
          borderRadius: "4px",
          backgroundColor: "rgba(25, 118, 210, 0.08)",
        }),
        
        // 选中状态样式（优先级最高）
        ...(isSelected && {
          outline: "2px solid #1976d2",
          outlineOffset: "2px",
          borderRadius: "4px",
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
      onClick={handleClick}>
      <Component
        {...component.data}
        // 在编辑模式下移除原有的点击事件和链接
        onClick={undefined}
        href={undefined}
      />
    </Box>
  );
});
