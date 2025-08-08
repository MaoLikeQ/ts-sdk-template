import React, { useState } from "react";
import { Box, Typography, Tabs, Tab, Chip, Divider, Card, CardContent } from "@/common/mui";
import { ControlPanelProps } from "@/types/EmailEditor";
import { CategoryIcon, LayoutIcon, PopupIcon } from "./icons";
import { DraggableComponent } from "../DragDrop/DraggableComponent";
import { EmailComponent } from "./types";
import {CustomBlockList,CustomContentList,CustomPopupList} from "../EmailElement"


/**
 * 右侧操作区域组件
 */
export const ControlPanel: React.FC<ControlPanelProps> = () => {
  const [activeTab, setActiveTab] = useState(0); // 0: 内容, 1: 区块, 2: Popup
  // 获取当前组件
  const getCurrentComponents = (): EmailComponent[] => {
    switch (activeTab) {
      case 0:
        return CustomContentList;
      case 1:
        return CustomBlockList;
      case 2:
        return CustomPopupList;
      default:
        return CustomContentList;
    }
  };

  // Tab标签配置
  const tabConfig = [
    { label: "组件", icon: <CategoryIcon />, count: CustomContentList.length },
    { label: "布局", icon: <LayoutIcon />, count: CustomBlockList.length },
    { label: "容器", icon: <PopupIcon />, count: CustomPopupList.length },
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
        {/* 可拖拽组件网格布局 */}
        {getCurrentComponents().length > 0 ? (
          <Box 
            sx={{ 
              display: "grid", 
              gridTemplateColumns: "repeat(3, 1fr)", 
              gap: 1.5,
              padding: 1,
              width: "100%",
              boxSizing: "border-box"
            }}>
            {getCurrentComponents().map((component, index) => (
              <DraggableComponent
                key={`${component.name}-${index}`}
                component={component}
                index={index}>
                <Card
                  sx={{
                    cursor: "grab",
                    transition: "all 0.2s ease",
                    height: "100px",
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "1px solid #e0e0e0",
                    borderRadius: 2,
                    backgroundColor: "white",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
                    boxSizing: "border-box",
                    "&:hover": {
                      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                      transform: "translateY(-1px)",
                      borderColor: "#1976d2",
                    },
                  }}>
                  <CardContent 
                    sx={{ 
                      p: 1, 
                      "&:last-child": { pb: 1 },
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      height: "100%",
                      width: "100%"
                    }}>
                    <Box 
                      sx={{ 
                        display: "flex", 
                        alignItems: "center", 
                        justifyContent: "center",
                        mb: 0.5,
                        fontSize: "24px"
                      }}>
                      {component.icon}
                    </Box>
                    <Typography 
                      variant="caption" 
                      fontWeight="medium"
                      sx={{ 
                        fontSize: "11px",
                        lineHeight: 1.2,
                        color: "text.primary"
                      }}>
                      {component.name.toUpperCase()}
                    </Typography>
                  </CardContent>
                </Card>
              </DraggableComponent>
            ))}
          </Box>
        ) : (
          /* 空状态提示 */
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
              暂无可用组件
            </Typography>
          </Box>
        )}
      </Box>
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
