import React from "react";
import { Box, IconButton, Tooltip } from "@/common/mui";
import { 
  DeleteIcon, 
  ContentCopyIcon, 
  SettingsIcon,
  DragIndicatorIcon 
} from "@/common/mui/icons";

interface ComponentToolbarProps {
  /** 组件ID */
  componentId: string;
  /** 是否可以上移 */
  canMoveUp?: boolean;
  /** 是否可以下移 */
  canMoveDown?: boolean;
  /** 删除回调 */
  onDelete?: () => void;
  /** 复制回调 */
  onDuplicate?: () => void;
  /** 上移回调 */
  onMoveUp?: () => void;
  /** 下移回调 */
  onMoveDown?: () => void;
  /** 设置回调 */
  onSettings?: () => void;
}

/**
 * 组件操作工具栏
 * Hover时显示在组件下方，带有向上的三角形箭头
 */
export const ComponentToolbar: React.FC<ComponentToolbarProps> = ({
  canMoveUp = true,
  canMoveDown = true,
  onDelete,
  onDuplicate,
  onMoveUp,
  onMoveDown,
  onSettings,
}) => {
  return (
    <Box
      sx={{
        position: "absolute",
        bottom: "-48px",
        right: "0",
        zIndex: 100,
        display: "flex",
        gap: 0.5,
        backgroundColor: "white",
        boxShadow: "0 2px 12px rgba(0, 0, 0, 0.15)",
        borderRadius: "6px",
        padding: "4px",
        border: "1px solid rgba(0, 0, 0, 0.1)",
        // 防止工具栏本身触发父元素的事件
        pointerEvents: "auto",
        
        // 向上的三角形箭头（徽标），位于工具栏右侧
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-8px",
          right: "16px",
          width: 0,
          height: 0,
          borderLeft: "8px solid transparent",
          borderRight: "8px solid transparent",
          borderBottom: "8px solid white",
          filter: "drop-shadow(0 -1px 1px rgba(0, 0, 0, 0.1))",
        },
        
        // 三角形的边框效果
        "&::after": {
          content: '""',
          position: "absolute",
          top: "-9px",
          right: "15px",
          width: 0,
          height: 0,
          borderLeft: "9px solid transparent",
          borderRight: "9px solid transparent",
          borderBottom: "9px solid rgba(0, 0, 0, 0.1)",
          zIndex: -1,
        },
      }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}>
      {/* 拖拽手柄 */}
      <Tooltip title="拖动排序" placement="top">
        <IconButton
          size="small"
          sx={{
            width: 28,
            height: 28,
            cursor: "grab",
            "&:active": { cursor: "grabbing" },
            "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
          }}>
          <DragIndicatorIcon sx={{ fontSize: 18 }} />
        </IconButton>
      </Tooltip>

      {/* 上移 */}
      {canMoveUp && onMoveUp && (
        <Tooltip title="上移 (Ctrl+↑)" placement="top">
          <IconButton
            size="small"
            onClick={onMoveUp}
            sx={{
              width: 28,
              height: 28,
              "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
            }}>
            <Box sx={{ fontSize: 18 }}>↑</Box>
          </IconButton>
        </Tooltip>
      )}

      {/* 下移 */}
      {canMoveDown && onMoveDown && (
        <Tooltip title="下移 (Ctrl+↓)" placement="top">
          <IconButton
            size="small"
            onClick={onMoveDown}
            sx={{
              width: 28,
              height: 28,
              "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
            }}>
            <Box sx={{ fontSize: 18 }}>↓</Box>
          </IconButton>
        </Tooltip>
      )}

      {/* 分割线 */}
      <Box sx={{ width: "1px", backgroundColor: "rgba(0, 0, 0, 0.1)", my: 0.5 }} />

      {/* 复制 */}
      {onDuplicate && (
        <Tooltip title="复制 (Ctrl+D)" placement="top">
          <IconButton
            size="small"
            onClick={onDuplicate}
            sx={{
              width: 28,
              height: 28,
              "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
            }}>
            <ContentCopyIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
      )}

      {/* 设置 */}
      {onSettings && (
        <Tooltip title="设置" placement="top">
          <IconButton
            size="small"
            onClick={onSettings}
            sx={{
              width: 28,
              height: 28,
              "&:hover": { backgroundColor: "rgba(0, 0, 0, 0.04)" },
            }}>
            <SettingsIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
      )}

      {/* 删除 */}
      {onDelete && (
        <Tooltip title="删除 (Delete)" placement="top">
          <IconButton
            size="small"
            onClick={onDelete}
            sx={{
              width: 28,
              height: 28,
              color: "error.main",
              "&:hover": { 
                backgroundColor: "rgba(211, 47, 47, 0.08)",
              },
            }}>
            <DeleteIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Tooltip>
      )}
    </Box>
  );
};

