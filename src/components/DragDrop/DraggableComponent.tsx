import React from "react";
import { useDrag } from "react-dnd";
import { EmailComponent } from "@/components/ControlPanel/types";
import { DragItemType } from "@/types/DragDrop";

interface DraggableComponentProps<> {
  data: any;
  children: React.ReactNode;
}

export const DraggableComponent: React.FC<DraggableComponentProps> = ({ data, children }) => {
  const [{ isDragging }, drag, dragPreview] = useDrag({
    type: DragItemType.EMAIL_COMPONENT,
    item: data,
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={(node) => {
        // 使用单个ref同时处理拖拽和预览
        drag(node);
        dragPreview(node);
      }}
      style={{
        opacity: isDragging ? 0.5 : 1,
        cursor: isDragging ? "grabbing" : "grab",
        transition: "opacity 0.2s ease",
        // 拖拽时保持原有样式，不额外渲染DOM
      }}>
      {children}
    </div>
  );
};
