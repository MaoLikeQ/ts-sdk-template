import React, { useRef, useEffect } from "react";
import { useDrop } from "react-dnd";
import { Box } from "@/common/mui";
import { DragItemType } from "@/types/dragDrop";

interface DropZoneProps {
  onDrop: (item: any) => void;
  index: number;
  small?: boolean;
  children?: React.ReactNode;
}

export const DropZone: React.FC<DropZoneProps> = ({ onDrop, small, children }) => {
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
        // 永远保持最小高度（small时0，有children时auto，空状态时120px）
        minHeight: small ? "0" : children ? "auto" : "120px",
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        
        // 拖拽时显示蒙层（绝对定位，不影响布局）
        ...(showDropZone && small && {
          "&::before": {
            content: '""',
            position: "absolute",
            top: "-12px",
            left: 0,
            right: 0,
            height: "24px",
            backgroundColor: "rgba(0, 123, 255, 0.08)",
            border: "2px dashed #007bff",
            borderRadius: "4px",
            pointerEvents: "none",
            zIndex: 10,
            transition: "all 0.2s ease",
          },
        }),
        
        // 空状态或有children时的拖拽蒙层
        ...(!small && showHover && {
          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 123, 255, 0.08)",
            border: "2px dashed #007bff",
            borderRadius: "4px",
            pointerEvents: "none",
            zIndex: 10,
            transition: "all 0.2s ease",
          },
        }),
      }}>
      {/* 渲染children（如EmptyState组件） */}
      {children}
      
      {/* 拖拽提示 - 只在没有children且拖拽悬停时显示 */}
      {!children && !small && showHover && (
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
          松开鼠标放置组件
        </Box>
      )}
    </Box>
  );
};
