import React, { useState, useCallback } from "react";
import { Box, Typography, Card, CardContent, Tabs, Tab, Chip, Tooltip, Divider } from "@/common/mui";
import { ControlPanelProps } from "@/types/email-editor";
import { CategoryIcon, LayoutIcon, PopupIcon } from "./icons";
import { contentComponents } from "./contentComponents";
import { blockComponents } from "./blockComponents";
import { popupComponents } from "./popupComponents";
import { EmailComponent } from "./types";
import { DraggableComponent } from "@/components/DragDrop/DraggableComponent";
import { ExportImportToolbar } from "@/components/VisualEditor/ExportImportToolbar";

/**
 * 右侧操作区域组件
 */
export const ControlPanel: React.FC<ControlPanelProps> = ({
  template,
  onTemplateChange,
  onSave,
  onPreview,
  uploadConfig,
  onExportHTML,
  onExportJSON,
  onImportJSON,
}) => {
  const [activeTab, setActiveTab] = useState(0); // 0: 内容, 1: 区块, 2: Popup

  // 插入React Email组件
  const insertElement = useCallback(
    (component: React.ReactElement) => {
      // 直接将React组件添加到模板中
      const componentString = React.createElement(component.type, component.props).toString();
      const newContent = template.content + componentString;
      onTemplateChange({
        ...template,
        content: newContent,
        updatedAt: new Date(),
      });
    },
    [template, onTemplateChange]
  );

  // 获取当前组件
  const getCurrentComponents = (): EmailComponent[] => {
    switch (activeTab) {
      case 0:
        return contentComponents;
      case 1:
        return blockComponents;
      case 2:
        return popupComponents;
      default:
        return contentComponents;
    }
  };

  // Tab标签配置
  const tabConfig = [
    { label: "组件", icon: <CategoryIcon />, count: contentComponents.length },
    { label: "布局", icon: <LayoutIcon />, count: blockComponents.length },
    { label: "容器", icon: <PopupIcon />, count: popupComponents.length },
  ];

  return (
    <Box
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "background.default",
        width: "380px",
      }}>
      {/* Tab导航 */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", backgroundColor: "background.paper" }}>
        <Tabs
          value={activeTab}
          onChange={(_, newValue) => setActiveTab(newValue)}
          variant="fullWidth"
          sx={{
            "& .MuiTab-root": {
              minHeight: 48,
              fontSize: "12px",
              fontWeight: 500,
            },
          }}>
          {tabConfig.map((tab, index) => (
            <Tab
              key={index}
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                  {tab.icon}
                  <span>{tab.label}</span>
                  <Chip
                    label={tab.count}
                    size="small"
                    color="primary"
                    sx={{
                      ml: 0.5,
                      height: 16,
                      fontSize: "10px",
                      "& .MuiChip-label": { px: 0.5 },
                    }}
                  />
                </Box>
              }
              sx={{
                textTransform: "none",
                "&.Mui-selected": {
                  color: "primary.main",
                  fontWeight: 600,
                },
              }}
            />
          ))}
        </Tabs>
      </Box>

      {/* 组件面板 */}
      <Box
        sx={{
          flex: 1,
          overflow: "auto",
          p: 2,
          backgroundColor: "background.paper",
        }}>
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 1.5 }}>
          {getCurrentComponents().map((component, index) => (
            <DraggableComponent
              key={`${component.name}-${index}`}
              component={component}
              index={index}>
              <Tooltip
                title={`拖拽或点击插入${component.name}组件`}
                placement="top">
                <Card
                  sx={{
                    cursor: "grab",
                    height: 90,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    border: 1,
                    borderColor: "divider",
                    borderRadius: 2,
                    backgroundColor: "background.paper",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    "&:hover": {
                      borderColor: "primary.main",
                      transform: "translateY(-2px)",
                      boxShadow: 4,
                      "& .component-icon": {
                        transform: "scale(1.1)",
                      },
                    },
                    "&:active": {
                      transform: "translateY(0px)",
                      boxShadow: 2,
                      cursor: "grabbing",
                    },
                  }}
                  onClick={() => insertElement(component.component)}>
                  {/* 特色标识 */}
                  {(component.name === "标题" ||
                    component.name === "文本段落" ||
                    component.name === "按钮" ||
                    component.name === "图片" ||
                    component.name === "促销卡片") && (
                    <Chip
                      label="热门"
                      size="small"
                      color="success"
                      sx={{
                        position: "absolute",
                        top: 4,
                        right: 4,
                        height: 16,
                        fontSize: "8px",
                        "& .MuiChip-label": { px: 0.5 },
                      }}
                    />
                  )}

                  <CardContent
                    sx={{
                      p: 1.5,
                      textAlign: "center",
                      "&:last-child": { pb: 1.5 },
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 0.5,
                    }}>
                    <Box
                      className="component-icon"
                      sx={{
                        fontSize: component.icon.length > 2 ? "18px" : "24px",
                        fontWeight: component.icon === "H" || component.icon === "T" ? 600 : 400,
                        transition: "transform 0.2s ease",
                        color: "text.secondary",
                      }}>
                      {component.icon}
                    </Box>
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: "11px",
                        fontWeight: 500,
                        color: "text.primary",
                        lineHeight: 1.2,
                        textAlign: "center",
                      }}>
                      {component.name}
                    </Typography>
                  </CardContent>
                </Card>
              </Tooltip>
            </DraggableComponent>
          ))}
        </Box>

        {/* 空状态提示 */}
        {getCurrentComponents().length === 0 && (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              height: "200px",
              color: "text.disabled",
              gap: 2,
            }}>
            <Box sx={{ fontSize: "48px", opacity: 0.5 }}>📦</Box>
            <Typography
              variant="body2"
              sx={{ textAlign: "center" }}>
              {activeTab === 1 ? "区块组件即将推出..." : activeTab === 2 ? "弹窗组件即将推出..." : "暂无组件"}
            </Typography>
          </Box>
        )}
      </Box>

      {/* 导出导入工具栏 */}
      {(onExportHTML || onExportJSON || onImportJSON) && (
        <>
          <Divider />
          <Box
            sx={{
              p: 1.5,
              backgroundColor: "background.paper",
              borderTop: 1,
              borderColor: "divider",
              display: "flex",
              justifyContent: "center",
            }}>
            <ExportImportToolbar
              onExportHTML={onExportHTML || (() => Promise.resolve(""))}
              onExportJSON={onExportJSON || (() => Promise.resolve(""))}
              onImportJSON={onImportJSON || (() => {})}
              onPreview={onPreview || (() => {})}
            />
          </Box>
        </>
      )}

      {/* 底部信息栏 */}
      <Divider />
      <Box
        sx={{
          p: 1.5,
          backgroundColor: "background.default",
          borderTop: 1,
          borderColor: "divider",
        }}>
        <Typography
          variant="caption"
          sx={{
            color: "text.secondary",
            fontSize: "10px",
            display: "block",
          }}>
          共 {getCurrentComponents().length} 个组件可用
        </Typography>
      </Box>
    </Box>
  );
};
