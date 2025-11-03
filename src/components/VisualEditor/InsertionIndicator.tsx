import React from "react";
import { Box } from "@/common/mui";

interface InsertionIndicatorProps {
  /** 显示位置：top 或 bottom */
  position: "top" | "bottom";
  /** 是否显示 */
  show: boolean;
}

/**
 * 拖拽插入位置指示器
 * 显示一条蓝色横线和阴影，指示新组件将插入的位置
 */
export const InsertionIndicator: React.FC<InsertionIndicatorProps> = ({ position, show }) => {
  if (!show) return null;

  return (
    <Box
      sx={{
        position: "absolute",
        [position]: "-2px",
        left: "-4px",
        right: "-4px",
        height: "4px",
        zIndex: 50,
        pointerEvents: "none",
        
        // 蓝色指示线
        "&::before": {
          content: '""',
          position: "absolute",
          top: "50%",
          left: 0,
          right: 0,
          height: "2px",
          backgroundColor: "#1976d2",
          transform: "translateY(-50%)",
          boxShadow: "0 0 4px rgba(25, 118, 210, 0.5)",
        },
        
        // 左侧圆点
        "&::after": {
          content: '""',
          position: "absolute",
          top: "50%",
          left: "-4px",
          width: "8px",
          height: "8px",
          backgroundColor: "#1976d2",
          borderRadius: "50%",
          transform: "translateY(-50%)",
          boxShadow: "0 0 4px rgba(25, 118, 210, 0.5)",
        },
      }}
    />
  );
};

