import React from "react";
import { Box, Typography } from "@/common/mui";
import { EmailIcon } from "@/common/mui/icons";

/**
 * 空状态组件
 * 当画布中没有组件时显示，引导用户拖拽组件
 */
export const EmptyState: React.FC = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100px",
        width: "100%",
        padding: 2,
        borderRadius: 1,
        backgroundColor: "#ffffff",
        // 始终保持虚线边框，避免hover时抖动
        border: "2px dashed rgba(25, 118, 210, 0.3)",
        transition: "background-color 0.2s ease, border-color 0.2s ease",
        "&:hover": {
          borderColor: "rgba(25, 118, 210, 0.5)",
          backgroundColor: "rgba(25, 118, 210, 0.02)",
        },
      }}>
      {/* 图标 */}
      <Box
        sx={{
          mr: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 48,
          height: 48,
          borderRadius: "50%",
          background: "linear-gradient(135deg, rgba(25, 118, 210, 0.1) 0%, rgba(25, 118, 210, 0.2) 100%)",
          flexShrink: 0,
        }}>
        <EmailIcon
          sx={{
            fontSize: 28,
            color: "#1976d2",
          }}
        />
      </Box>

      {/* 文字内容 */}
      <Box>
        <Typography
          variant="body1"
          sx={{
            fontWeight: 500,
            color: "text.primary",
            mb: 0.5,
          }}>
          拖拽组件到此处开始设计
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            fontSize: "0.875rem",
          }}>
          从左侧面板选择按钮、容器、图片等组件
        </Typography>
      </Box>
    </Box>
  );
};

