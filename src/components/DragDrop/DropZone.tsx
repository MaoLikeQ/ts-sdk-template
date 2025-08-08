import React, { useRef, useEffect } from "react";
import { useDrop } from "react-dnd";
import { Box } from "@/common/mui";
import { DragItemType, DraggedEmailComponent, DropResult } from "@/types/DragDrop";

interface DropZoneProps {
  onDrop: (item: DraggedEmailComponent, dropResult: DropResult) => void;
  containerId?: string;
  index: number;
  children?: React.ReactNode;
  isActive?: boolean;
  minHeight?: number;
  placeholder?: string;
}

export const DropZone: React.FC<DropZoneProps> = ({
  onDrop,
  containerId,
  index,
  children,
  isActive,
  minHeight = 120,
  placeholder = "拖拽组件到此处",
}) => {
  const dropRef = useRef<HTMLDivElement>(null);
  const [{ isOver, canDrop }, drop] = useDrop({
    accept: DragItemType.EMAIL_COMPONENT,
    drop: (item: DraggedEmailComponent): DropResult => {
      const dropResult: DropResult = {
        targetContainerId: containerId,
        targetIndex: index,
      };
      onDrop(item, dropResult);
      return dropResult;
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });

  useEffect(() => {
    drop(dropRef.current);
  }, [drop]);

  const isEmpty = !children || (Array.isArray(children) && children.length === 0);
  const showDropZone = isEmpty || isActive;
  const showHover = isOver && canDrop;

  return (
    <Box
      ref={dropRef}
      sx={{
        position: "relative",
        minHeight: showDropZone ? minHeight : "auto",
        width: "100%",
        backgroundColor: showHover
          ? "rgba(0, 123, 255, 0.1)"
          : showDropZone
            ? "rgba(248, 249, 250, 0.8)"
            : "transparent",
        border: showDropZone ? (showHover ? "2px dashed #007bff" : "2px dashed #dee2e6") : "none",
        borderRadius: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.2s ease",
        "&:hover": showDropZone
          ? {
            backgroundColor: "rgba(0, 123, 255, 0.05)",
            borderColor: "#007bff",
          }
          : {},
      }}>
      {/* 确保children内容正确渲染 */}
      {React.Children.count(children) > 0 && (
        <React.Fragment>
          {children}
        </React.Fragment>
      )}

      {/* 空状态占位符 - 只在没有children时显示 */}
      {showDropZone && isEmpty && (
        <Box
          sx={{
            color: "#6c757d",
            fontSize: "0.875rem",
            textAlign: "center",
            fontStyle: "italic",
            userSelect: "none",
            pointerEvents: "none",
            position: "absolute",
            zIndex: 1,
          }}>
          {showHover ? "松开鼠标放置组件" : placeholder}
        </Box>
      )}
    </Box>
  );
};
