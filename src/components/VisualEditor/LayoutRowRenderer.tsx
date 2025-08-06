import React from "react";
import { Box } from "@/common/mui";
import { Row, Column } from "@react-email/components";
import { ComponentInstance } from "@/types/drag-drop";
import { ComponentRenderer } from "./ComponentRenderer";
import { DropZone } from "../DragDrop/DropZone";
import { DraggedEmailComponent, DropResult } from "@/types/drag-drop";

interface LayoutRowRendererProps {
  instance: ComponentInstance;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  onComponentDrop: (item: DraggedEmailComponent, dropResult: DropResult) => void;
  renderComponentTree: (components: ComponentInstance[], parentId?: string) => React.ReactNode;
}

/**
 * 增强的行布局渲染器，显示列的比例信息
 */
export const LayoutRowRenderer: React.FC<LayoutRowRendererProps> = ({
  instance,
  isSelected,
  onSelect,
  onDelete,
  onEdit,
  onComponentDrop,
  renderComponentTree,
}) => {
  const columns = instance.children || [];

  // 计算列的比例
  const calculateColumnPercentages = (columns: ComponentInstance[]) => {
    if (columns.length === 0) return [];

    // 简单平均分配，实际项目中可以根据列的width属性计算
    const percentage = Math.round(100 / columns.length);
    return columns.map((_, index) =>
      index === columns.length - 1
        ? 100 - percentage * (columns.length - 1) // 最后一列补齐剩余百分比
        : percentage
    );
  };

  const columnPercentages = calculateColumnPercentages(columns);

  const handleColumnDrop = (columnIndex: number) => (item: DraggedEmailComponent, dropResult: DropResult) => {
    onComponentDrop(item, {
      ...dropResult,
      targetContainerId: columns[columnIndex]?.id,
      targetIndex: dropResult.targetIndex,
    });
  };

  return (
    <ComponentRenderer
      instance={instance}
      isSelected={isSelected}
      onSelect={onSelect}
      onDelete={onDelete}
      onEdit={onEdit}>
      <Row {...instance.props}>
        <Box sx={{ width: "100%", position: "relative" }}>
          {/* 行布局标签和操作 */}
          {isSelected && (
            <Box
              sx={{
                position: "absolute",
                top: -24,
                left: 0,
                right: 0,
                height: 24,
                backgroundColor: "rgba(0, 123, 255, 0.1)",
                border: "1px solid #007bff",
                borderBottom: "none",
                borderRadius: "4px 4px 0 0",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                px: 1,
                fontSize: "0.75rem",
                color: "#007bff",
                zIndex: 10,
              }}>
              <span>📏 行布局 ({columns.length}列)</span>
              <Box sx={{ display: "flex", gap: 0.5 }}>
                {columnPercentages.map((percentage, index) => (
                  <span
                    key={index}
                    style={{ fontWeight: "bold" }}>
                    {percentage}%
                  </span>
                ))}
              </Box>
            </Box>
          )}

          {/* 列容器 */}
          <Box sx={{ display: "flex", minHeight: 80 }}>
            {columns.length === 0 ? (
              // 空行状态 - 显示添加列的提示
              <Box
                sx={{
                  width: "100%",
                  minHeight: 80,
                  border: "2px dashed #dee2e6",
                  borderRadius: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#6c757d",
                  fontSize: "0.875rem",
                  fontStyle: "italic",
                  backgroundColor: "rgba(248, 249, 250, 0.5)",
                }}>
                拖拽组件到此行或从左侧添加列组件
              </Box>
            ) : (
              columns.map((column, index) => (
                <Box
                  key={column.id}
                  sx={{
                    flex: 1,
                    position: "relative",
                    minHeight: 80,
                    border: isSelected ? "1px dashed #007bff" : "1px dashed transparent",
                    borderRadius: 1,
                    margin: "2px",
                  }}>
                  {/* 列比例标签 */}
                  {isSelected && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: -18,
                        left: "50%",
                        transform: "translateX(-50%)",
                        backgroundColor: "#007bff",
                        color: "white",
                        fontSize: "0.75rem",
                        fontWeight: "bold",
                        px: 1,
                        py: 0.25,
                        borderRadius: "0 0 4px 4px",
                        zIndex: 5,
                      }}>
                      {columnPercentages[index]}%
                    </Box>
                  )}

                  <Column
                    {...column.props}
                    style={{ ...column.props?.style, width: "100%" }}>
                    {column.children && column.children.length > 0 ? (
                      renderComponentTree(column.children, column.id)
                    ) : (
                      <DropZone
                        onDrop={handleColumnDrop(index)}
                        containerId={column.id}
                        index={0}
                        minHeight={60}
                        placeholder={`拖拽组件到第${index + 1}列`}
                      />
                    )}

                    {/* 列底部的拖放区域 */}
                    {column.children && column.children.length > 0 && (
                      <DropZone
                        onDrop={handleColumnDrop(index)}
                        containerId={column.id}
                        index={column.children.length}
                        minHeight={20}
                        placeholder="继续添加..."
                      />
                    )}
                  </Column>
                </Box>
              ))
            )}
          </Box>
        </Box>
      </Row>
    </ComponentRenderer>
  );
};
