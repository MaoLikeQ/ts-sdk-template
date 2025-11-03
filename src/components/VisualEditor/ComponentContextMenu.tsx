import React from "react";
import { Menu, MenuItem, ListItemIcon, ListItemText, Divider, Box } from "@/common/mui";
import {
  DeleteIcon,
  ContentCopyIcon,
  SettingsIcon,
} from "@/common/mui/icons";

export interface ContextMenuPosition {
  mouseX: number;
  mouseY: number;
}

interface ComponentContextMenuProps {
  /** 菜单位置 */
  position: ContextMenuPosition | null;
  /** 关闭回调 */
  onClose: () => void;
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
 * 组件右键菜单
 * 提供完整的组件操作选项
 */
export const ComponentContextMenu: React.FC<ComponentContextMenuProps> = ({
  position,
  onClose,
  canMoveUp = true,
  canMoveDown = true,
  onDelete,
  onDuplicate,
  onMoveUp,
  onMoveDown,
  onSettings,
}) => {
  const handleMenuClick = (action: () => void) => {
    action();
    onClose();
  };

  return (
    <Menu
      open={position !== null}
      onClose={onClose}
      anchorReference="anchorPosition"
      anchorPosition={
        position !== null
          ? { top: position.mouseY, left: position.mouseX }
          : undefined
      }
      slotProps={{
        paper: {
          sx: {
            minWidth: 200,
            boxShadow: "0 2px 12px rgba(0, 0, 0, 0.15)",
          },
        },
      }}>
      {/* 编辑组 */}
      {onDuplicate && (
        <MenuItem onClick={() => handleMenuClick(onDuplicate)}>
          <ListItemIcon>
            <ContentCopyIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>复制</ListItemText>
          <ListItemText sx={{ textAlign: "right", color: "text.secondary", fontSize: "0.75rem" }}>
            Ctrl+D
          </ListItemText>
        </MenuItem>
      )}

      <Divider />

      {/* 排序组 */}
      {onMoveUp && (
        <MenuItem onClick={() => handleMenuClick(onMoveUp)} disabled={!canMoveUp}>
          <ListItemIcon>
            <Box sx={{ fontSize: 20 }}>↑</Box>
          </ListItemIcon>
          <ListItemText>上移</ListItemText>
          <ListItemText sx={{ textAlign: "right", color: "text.secondary", fontSize: "0.75rem" }}>
            Ctrl+↑
          </ListItemText>
        </MenuItem>
      )}

      {onMoveDown && (
        <MenuItem onClick={() => handleMenuClick(onMoveDown)} disabled={!canMoveDown}>
          <ListItemIcon>
            <Box sx={{ fontSize: 20 }}>↓</Box>
          </ListItemIcon>
          <ListItemText>下移</ListItemText>
          <ListItemText sx={{ textAlign: "right", color: "text.secondary", fontSize: "0.75rem" }}>
            Ctrl+↓
          </ListItemText>
        </MenuItem>
      )}

      <Divider />

      {/* 设置 */}
      {onSettings && (
        <MenuItem onClick={() => handleMenuClick(onSettings)}>
          <ListItemIcon>
            <SettingsIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>设置</ListItemText>
        </MenuItem>
      )}

      <Divider />

      {/* 删除 */}
      {onDelete && (
        <MenuItem
          onClick={() => handleMenuClick(onDelete)}
          sx={{
            color: "error.main",
            "&:hover": {
              backgroundColor: "rgba(211, 47, 47, 0.08)",
            },
          }}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" sx={{ color: "error.main" }} />
          </ListItemIcon>
          <ListItemText>删除</ListItemText>
          <ListItemText sx={{ textAlign: "right", color: "text.secondary", fontSize: "0.75rem" }}>
            Delete
          </ListItemText>
        </MenuItem>
      )}
    </Menu>
  );
};

