import React from "react";
import { Box } from "@/common/mui";
import RootContainer from "./RootContainer";
import Setting from "../Setting";
import { useSnapshot } from "valtio";
import { useUIStore } from "@/contexts/ServiceContext";

/**
 * 可视化画布
 * @param onComponentAdd 添加组件
 * @param onComponentUpdate 更新组件
 * @param onComponentDelete 删除组件
 * @param onComponentSelect 选择组件
 * @param onComponentEdit 编辑组件
 */
export const VisualCanvas: React.FC = () => {
  // 使用新的UIStore Hook
  const uiStore = useUIStore();
  const { mode } = useSnapshot(uiStore);
  const isEditMode = mode === "edit";

  // 处理点击空白区域取消选中
  const handleCanvasClick = (e: React.MouseEvent) => {
    if (isEditMode && e.target === e.currentTarget) {
      uiStore.selectedComponentId = undefined;
    }
  };
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0, 0, 0, 0.75)",
        backgroundImage: `
          linear-gradient(45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, 0.05) 75%),
          linear-gradient(45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, 0.05) 75%)
        `,
        backgroundSize: "20px 20px",
        backgroundPosition: "0 0, 10px 10px",
        overflow: "auto",
        p: 3,
      }}
      onClick={handleCanvasClick}>
      <Setting />
      <RootContainer />
    </Box>
  );
};
