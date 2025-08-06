import React from "react";
import { useDrop } from "react-dnd";
import { Box } from "@/common/mui";
import { DragItemType, DraggedEmailComponent, DropResult } from "@/types/drag-drop";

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
  minHeight = 60,
  placeholder = "拖拽组件到此处",
}) => {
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

  const isEmpty = !children || (Array.isArray(children) && children.length === 0);
  const showDropZone = isEmpty || isActive;
  const showHover = isOver && canDrop;

  return (
    <Box
      ref={drop}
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
      {children}

      {showDropZone && isEmpty && (
        <Box
          sx={{
            color: "#6c757d",
            fontSize: "0.875rem",
            textAlign: "center",
            fontStyle: "italic",
            userSelect: "none",
            pointerEvents: "none",
          }}>
          {showHover ? "松开鼠标放置组件" : placeholder}
        </Box>
      )}
    </Box>
  );
};
