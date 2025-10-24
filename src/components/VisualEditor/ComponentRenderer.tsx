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
  const { selectedComponentId, mode, isSettingPanelOpen } = useSnapshot(uiStore);
  
  const component = components[id];
  const isSelected = selectedComponentId === id;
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

  // 编辑模式：添加选中和交互功能
  return (
    <Box
      sx={{
        position: "relative",
        display: "inline-block",
        width: "100%",
        // 选中状态的视觉反馈 - 当设置面板打开时不显示背景色
        ...(isSelected && {
          outline: "2px solid #1976d2",
          outlineOffset: "2px",
          borderRadius: "4px",
          ...(!isSettingPanelOpen && {
            backgroundColor: "rgba(25, 118, 210, 0.05)",
          }),
        }),
        // 编辑模式下添加伪元素选择器
        "&::after": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 1,
          cursor: "pointer",
          backgroundColor: "transparent",
          // 悬停效果
          "&:hover": {
            backgroundColor: "rgba(25, 118, 210, 0.1)",
            outline: "1px dashed #1976d2",
            outlineOffset: "1px",
          },
        },
        // 禁用内部元素的点击事件
        "& *": {
          pointerEvents: "none",
        },
      }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();

        const isCurrentSelected = selectedComponentId === id;

        // 如果点击的是已选中的组件
        if (isCurrentSelected) {
          // 如果设置面板已打开，不做任何处理
          if (isSettingPanelOpen) {
            return;
          }

          // 如果设置面板已关闭，重新触发选择以打开设置面板
          uiStore.deselectComponent();
          setTimeout(() => {
            uiStore.selectComponent(id);
          }, 0);
        } else {
          // 选择新组件
          uiStore.selectComponent(id);
        }
      }}>
      <Component
        {...component.data}
        // 在编辑模式下移除原有的点击事件和链接
        onClick={undefined}
        href={undefined}
      />
    </Box>
  );
});
