import React, { useRef, useEffect } from "react";
import { useDrop } from "react-dnd";
import { Box } from "@/common/mui";
import { DragItemType, DraggedEmailComponent } from "@/types/DragDrop";

interface DropZoneProps {
  onDrop: (item: any, ) => void;
  index: number;
}

export const DropZone: React.FC<DropZoneProps> = ({
  onDrop,
}) => {
  const dropRef = useRef<HTMLDivElement>(null);
  const [{ isOver, canDrop }, drop] = useDrop({
    accept: DragItemType.EMAIL_COMPONENT,
    drop: onDrop,
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      canDrop: monitor.canDrop(),
    }),
  });

  useEffect(() => {
    drop(dropRef.current);
  }, [drop]);

  const showDropZone = true;
  const showHover = isOver && canDrop;

  return (
    <Box
      ref={dropRef}
      sx={{
        position: "relative",
        minHeight: "120px",
        width: "100%",
        backgroundColor: showHover
          ? "rgba(0, 123, 255, 0.1)"
          : showDropZone
            ? "rgba(248, 249, 250)"
            : "transparent",
        border: showDropZone ? (showHover ? "2px dashed #007bff" : "2px dashed #dee2e6") : "none",
        borderRadius: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.2s ease",
        "&:hover": showDropZone
          ? {
            backgroundColor: "rgba(0, 123, 255, 0.7)",
            borderColor: "#007bff",
          }
          : {},
      }}>

      {/* 空状态占位符 - 只在没有children时显示 */}
      {showDropZone  && (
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
          {showHover ? "松开鼠标放置组件" : '单击添加组件'}
        </Box>
      )}
    </Box>
  );
};
