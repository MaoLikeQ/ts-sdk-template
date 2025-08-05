import React, { useState, useEffect } from "react";
import { Box } from "@/common/mui";
import { EditorAreaProps } from "@/types/email-editor";



/**
 * 左侧编辑区域组件 - 仅显示编辑内容预览
 */
export const EditorArea: React.FC<EditorAreaProps> = ({ template, onContentChange: _onContentChange, config: _config }) => {
  const [htmlContent, setHtmlContent] = useState(template.content);

  // 监听模板变化
  useEffect(() => {
    if (template.content !== htmlContent) {
      setHtmlContent(template.content);
    }
  }, [template.content, htmlContent]);

  // 创建透明黑色蒙层背景样式（棋盘格）
  const overlayBackground = {
    backgroundColor: "rgba(0, 0, 0, 0.75)", // 透明黑色蒙层基色
    backgroundImage: `
      linear-gradient(45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, 0.05) 75%),
      linear-gradient(45deg, rgba(255, 255, 255, 0.05) 25%, transparent 25%, transparent 75%, rgba(255, 255, 255, 0.05) 75%)
    `,
    backgroundSize: "20px 20px",
    backgroundPosition: "0 0, 10px 10px",
  };

  return (
    <Box 
      sx={{ 
        width: "100%",
        height: "100%", 
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        ...overlayBackground,
        overflow: "auto",
        p: 3,
      }}
    >
      {/* 编辑内容预览区域 - 居中显示 */}
      <Box
        sx={{
          maxWidth: "600px", // 限制最大宽度，使内容居中
          width: "100%",
          minHeight: "400px",
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          boxShadow: "0 12px 40px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1)",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          overflow: "auto",
          p: 2, // 添加内边距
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
        }}
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    </Box>
  );
};
