import React from "react";
import { Box, IconButton, Tooltip } from "@/common/mui";
import { Delete as DeleteIcon, Edit as EditIcon } from "@mui/icons-material";
import { ComponentInstance } from "@/types/drag-drop";
import {
  Container,
  Section,
  Row,
  Column,
  Heading,
  Text,
  Button,
  Link,
  Img,
  Hr,
  Preview,
  CodeBlock,
  CodeInline,
  Markdown,
  Font,
} from "@react-email/components";

interface ComponentRendererProps {
  instance: ComponentInstance;
  isSelected?: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  children?: React.ReactNode;
}

export const ComponentRenderer: React.FC<ComponentRendererProps> = React.memo(
  ({ instance, isSelected, onSelect, onDelete, onEdit, children }) => {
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

    // 根据组件类型渲染对应的 react-email 组件
    const renderEmailComponent = () => {
      const { componentType, props } = instance;

      switch (componentType) {
        case "Container":
          return <Container {...props}>{children}</Container>;
        case "Section":
          return <Section {...props}>{children}</Section>;
        case "Row":
          return <Row {...props}>{children}</Row>;
        case "Column":
          return <Column {...props}>{children}</Column>;
        case "Heading":
          return <Heading {...props}>{props.children || "标题"}</Heading>;
        case "Text":
          return <Text {...props}>{props.children || "文本内容"}</Text>;
        case "Button":
          return <Button {...props}>{props.children || "按钮"}</Button>;
        case "Link":
          return <Link {...props}>{props.children || "链接"}</Link>;
        case "Img":
          return <Img {...props} />;
        case "Hr":
          return <Hr {...props} />;
        case "Preview":
          return <Preview {...props}>{props.children || "预览文本"}</Preview>;
        case "CodeBlock":
          return <CodeBlock {...props} />;
        case "CodeInline":
          return <CodeInline {...props}>{props.children || "代码"}</CodeInline>;
        case "Markdown":
          return <Markdown {...props}>{props.children || "## Markdown"}</Markdown>;
        case "Font":
          return <Font {...props} />;
        default:
          return <div>未知组件类型: {componentType}</div>;
      }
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
