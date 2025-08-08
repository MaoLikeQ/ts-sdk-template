import React from "react";
import { Box, IconButton, Tooltip } from "@/common/mui";
import { Delete as DeleteIcon, Edit as EditIcon } from "@mui/icons-material";
import { ComponentInstance } from "@/types/DragDrop";


interface ComponentRendererProps {
  instance: ComponentInstance;
  isSelected?: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  children?: React.ReactNode;
}

export const ComponentRenderer: React.FC<ComponentRendererProps> = React.memo(
  ({ instance, isSelected, onSelect, onDelete, onEdit }) => {
    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      onSelect(instance.id);
    };

    const handleDelete = (e: React.MouseEvent) => {
      e.stopPropagation();
      onDelete(instance.id);
    };

    const handleEdit = (e: React.MouseEvent) => {
      e.stopPropagation();
      onEdit(instance.id);
    };

    // 简化组件渲染：不再处理具体组件类型
    const renderEmailComponent = () => {
      return (
        <div 
          style={{
            padding: "16px",
            border: "2px dashed #e0e0e0",
            borderRadius: "8px",
            backgroundColor: "#f5f5f5",
            textAlign: "center",
            color: "#666",
            minHeight: "60px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          暂无组件渲染
        </div>
      );
    };

    return (
      <Box
        onClick={handleClick}
        sx={{
          position: "relative",
          border: isSelected ? "2px solid #007bff" : "1px solid transparent",
          borderRadius: 1,
          cursor: "pointer",
          transition: "all 0.2s ease",
          "&:hover": {
            border: "1px solid #007bff",
            "& .component-toolbar": {
              opacity: 1,
            },
          },
        }}>
        {renderEmailComponent()}

        {/* 组件工具栏 */}
        {isSelected && (
          <Box
            className="component-toolbar"
            sx={{
              position: "absolute",
              top: -2,
              right: -2,
              display: "flex",
              gap: 0.5,
              opacity: 0,
              transition: "opacity 0.2s ease",
              zIndex: 10,
            }}>
            <Tooltip title="编辑属性">
              <IconButton
                size="small"
                onClick={handleEdit}
                sx={{
                  backgroundColor: "white",
                  border: "1px solid #007bff",
                  "&:hover": { backgroundColor: "#f8f9fa" },
                }}>
                <EditIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            <Tooltip title="删除组件">
              <IconButton
                size="small"
                onClick={handleDelete}
                sx={{
                  backgroundColor: "white",
                  border: "1px solid #dc3545",
                  color: "#dc3545",
                  "&:hover": { backgroundColor: "#fff5f5" },
                }}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Box>
    );
  }
);
