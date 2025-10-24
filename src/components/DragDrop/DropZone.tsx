import React, { useRef, useEffect } from "react";
import { useDrop } from "react-dnd";
import { Box } from "@/common/mui";
import { DragItemType, DraggedEmailComponent } from "@/types/dragDrop";

interface DropZoneProps {
  onDrop: (item: any) => void;
  index: number;
  small?: boolean;
}

export const DropZone: React.FC<DropZoneProps> = ({ onDrop, small }) => {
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

  const showDropZone = isOver && canDrop;
  const showHover = isOver && canDrop;

  return (
    <Box
      ref={dropRef}
      sx={{
        position: "relative",
        minHeight: small ? "20px" : "120px",
        width: "100%",
        backgroundColor: showHover ? "rgba(0, 123, 255, 0.1)" : "transparent",
        border: showDropZone ? (showHover ? "2px dashed #007bff" : (small ? "1px dashed #dee2e6" : "2px dashed #dee2e6")) : "none",
        borderRadius: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "all 0.2s ease",
      }}>
      {/* 空状态占位符 - 只在没有children时显示 */}
      {!small && showHover && (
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
          {showHover ? "松开鼠标放置组件" : "拖动添加组件"}
        </Box>
      )}
    </Box>
  );
};
