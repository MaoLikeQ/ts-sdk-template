import React from "react";
import { useDrag } from "react-dnd";
import { Box, Card, CardContent, Typography, Chip } from "@/common/mui";
import { EmailComponent } from "@/components/ControlPanel/types";
import { DragItemType, DraggedEmailComponent } from "@/types/drag-drop";
import { v4 as uuidv4 } from "uuid";

interface DraggableComponentProps {
  component: EmailComponent;
  children: React.ReactNode;
  index: number;
}

export const DraggableComponent: React.FC<DraggableComponentProps> = ({ component, children, index }) => {
  const [{ isDragging }, drag, dragPreview] = useDrag({
    type: DragItemType.EMAIL_COMPONENT,
    item: (): DraggedEmailComponent => ({
      type: DragItemType.EMAIL_COMPONENT,
      component: component,
      id: uuidv4(),
    }),
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <>
      {/* 拖拽预览 */}
      <div
        ref={dragPreview}
        style={{ display: "none" }}>
        <Card
          elevation={4}
          sx={{
            minWidth: 200,
            backgroundColor: "white",
            border: "2px solid #007bff",
            borderRadius: 2,
          }}>
          <CardContent sx={{ p: 2 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <Typography
                variant="body2"
                component="span">
                {component.icon}
              </Typography>
              <Typography
                variant="subtitle2"
                fontWeight="bold">
                {component.name}
              </Typography>
            </Box>
            <Chip
              label={component.category}
              size="small"
              variant="outlined"
              sx={{ fontSize: "0.7rem" }}
            />
          </CardContent>
        </Card>
      </div>

      {/* 实际拖拽源 */}
      <div
        ref={drag}
        style={{
          opacity: isDragging ? 0.5 : 1,
          cursor: isDragging ? "grabbing" : "grab",
          transition: "opacity 0.2s ease",
        }}>
        {children}
      </div>
    </>
  );
};
