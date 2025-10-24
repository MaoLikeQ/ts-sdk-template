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
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "400px",
        width: "100%",
        padding: 4,
        borderRadius: 2,
        background: "linear-gradient(135deg, rgba(25, 118, 210, 0.03) 0%, rgba(25, 118, 210, 0.08) 100%)",
        border: "2px dashed rgba(25, 118, 210, 0.3)",
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          borderColor: "rgba(25, 118, 210, 0.5)",
          background: "linear-gradient(135deg, rgba(25, 118, 210, 0.05) 0%, rgba(25, 118, 210, 0.12) 100%)",
        },
      }}>
      {/* 图标 */}
      <Box
        sx={{
          mb: 3,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: "linear-gradient(135deg, rgba(25, 118, 210, 0.1) 0%, rgba(25, 118, 210, 0.2) 100%)",
          animation: "pulse 2s ease-in-out infinite",
          "@keyframes pulse": {
            "0%, 100%": {
              transform: "scale(1)",
              opacity: 1,
            },
            "50%": {
              transform: "scale(1.05)",
              opacity: 0.9,
            },
          },
        }}>
        <EmailIcon
          sx={{
            fontSize: 64,
            color: "#1976d2",
          }}
        />
      </Box>

      {/* 主标题 */}
      <Typography
        variant="h5"
        sx={{
          mb: 1.5,
          fontWeight: 600,
          color: "text.primary",
          textAlign: "center",
        }}>
        开始设计您的邮件模板
      </Typography>

      {/* 副标题 */}
      <Typography
        variant="body1"
        sx={{
          mb: 0.5,
          color: "text.secondary",
          textAlign: "center",
          maxWidth: 400,
        }}>
        从左侧组件面板拖拽组件到此处
      </Typography>

      {/* 提示文字 */}
      <Typography
        variant="body2"
        sx={{
          color: "text.disabled",
          textAlign: "center",
          fontStyle: "italic",
        }}>
        支持按钮、容器、图片等多种组件
      </Typography>
    </Box>
  );
};

