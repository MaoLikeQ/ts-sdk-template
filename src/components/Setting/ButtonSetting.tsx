import {
  Drawer,
  Box,
  Typography,
  TextField,
  FormControl,
  Select,
  MenuItem,
  Button,
  Stack,
  IconButton,
  FormControlLabel,
  RadioGroup,
  Radio,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
} from "@/common/mui";
import { Close, ExpandMoreIcon, LinkIcon, ColorIcon, SettingsIcon } from "@/common/mui/icons";
import editorStore from "@/store/editorStore";
import { useSnapshot } from "valtio";
import { useState } from "react";

interface ButtonSettingProps {
  /** 是否显示设置面板 */
  open: boolean;
  /** 关闭回调 */
  onClose: () => void;
  /** 当前选中的组件ID */
  componentId?: string;
}

export default function ButtonSetting({ open, onClose, componentId }: ButtonSettingProps) {
  if (!componentId) return null;
  const snap = useSnapshot(editorStore);
  // 获取当前组件的数据
  const currentComponent = componentId ? snap.components[componentId] : null;
  if (!currentComponent) return null;
  const currentData = currentComponent?.data || {};
  // 更新组件属性
  const updateComponentProp = (key: string, value: any) => {
    if (!componentId) return;
    const component = editorStore.components[componentId];
    if (component) {
      component.data[key] = value;
    }
  };

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      keepMounted={false}
      hideBackdrop={true}
      sx={{
        "& .MuiDrawer-paper": {
          width: 380,
          boxSizing: "border-box",
          bgcolor: "#f8f9fa",
          borderRight: "none",
          boxShadow: "0 0 20px rgba(0, 0, 0, 0.08)",
        },
      }}>
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        {/* 头部 */}
        <Box
          sx={{
            px: 3,
            py: 2.5,
            borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            bgcolor: "white",
          }}>
          <Typography
            variant="h6"
            fontWeight={600}
            sx={{ color: "#1a1a1a", fontSize: "1.1rem" }}>
            按钮设置
          </Typography>
          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              color: "#9ca3af",
              width: 32,
              height: 32,
              "&:hover": {
                bgcolor: "#f3f4f6",
                color: "#6b7280",
                transform: "scale(1.05)",
              },
              transition: "all 0.2s ease",
            }}>
            <Close fontSize="small" />
          </IconButton>
        </Box>

        {/* 设置内容 */}
        <Box sx={{ flex: 1, overflow: "auto" }}>
          {!componentId ? (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "200px",
                flexDirection: "column",
                gap: 1,
                color: "#666",
              }}>
              <Typography
                variant="body2"
                color="#999">
                请选择一个按钮组件
              </Typography>
            </Box>
          ) : (
            <Box>
              {/* 基础设置 */}
              <Accordion
                defaultExpanded
                disableGutters
                elevation={0}
                sx={{
                  bgcolor: "transparent",
                  "&:before": { display: "none" },
                  "& .MuiAccordionSummary-root": {
                    bgcolor: "white",
                    borderBottom: "1px solid #f0f0f0",
                    minHeight: 56,
                    "& .MuiAccordionSummary-content": {
                      alignItems: "center",
                      gap: 1,
                    },
                  },
                  "& .MuiAccordionDetails-root": {
                    bgcolor: "white",
                    pt: 3,
                    pb: 2,
                    px: 3,
                  },
                }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <LinkIcon sx={{ color: "#3b82f6", fontSize: 20 }} />
                  <Typography
                    fontWeight={600}
                    sx={{ color: "#1a1a1a" }}>
                    基础设置
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Stack spacing={3}>
                    {/* 按钮文本 */}
                    <Box>
                      <Typography
                        variant="body2"
                        fontWeight={500}
                        sx={{
                          mb: 1.5,
                          color: "#374151",
                          fontSize: "0.875rem",
                        }}>
                        按钮文本
                      </Typography>
                      <TextField
                        size="small"
                        fullWidth
                        value={currentData.label || "按钮"}
                        onChange={(e) => updateComponentProp("label", e.target.value)}
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                            bgcolor: "#fafbfc",
                            fontSize: "0.875rem",
                            "& fieldset": {
                              borderColor: "#e5e7eb",
                              borderWidth: 1,
                            },
                            "&:hover": {
                              bgcolor: "#f9fafb",
                              "& fieldset": {
                                borderColor: "#d1d5db",
                              },
                            },
                            "&.Mui-focused": {
                              bgcolor: "white",
                              "& fieldset": {
                                borderColor: "#3b82f6",
                                borderWidth: 2,
                              },
                            },
                          },
                        }}
                      />
                    </Box>

                    {/* 跳转链接 */}
                    <Box>
                      <Typography
                        variant="body2"
                        fontWeight={500}
                        sx={{
                          mb: 1.5,
                          color: "#374151",
                          fontSize: "0.875rem",
                        }}>
                        跳转链接
                      </Typography>
                      <TextField
                        size="small"
                        fullWidth
                        value={currentData.href || "https://react.email"}
                        onChange={(e) => updateComponentProp("href", e.target.value)}
                        placeholder="https://example.com"
                        sx={{
                          "& .MuiOutlinedInput-root": {
                            borderRadius: 2,
                            bgcolor: "#fafbfc",
                            fontSize: "0.875rem",
                            "& fieldset": {
                              borderColor: "#e5e7eb",
                              borderWidth: 1,
                            },
                            "&:hover": {
                              bgcolor: "#f9fafb",
                              "& fieldset": {
                                borderColor: "#d1d5db",
                              },
                            },
                            "&.Mui-focused": {
                              bgcolor: "white",
                              "& fieldset": {
                                borderColor: "#3b82f6",
                                borderWidth: 2,
                              },
                            },
                          },
                        }}
                      />
                    </Box>

                    {/* 跳转方式 */}
                    <Box>
                      <Typography
                        variant="body2"
                        fontWeight={500}
                        sx={{
                          mb: 1.5,
                          color: "#374151",
                          fontSize: "0.875rem",
                        }}>
                        跳转方式
                      </Typography>
                      <FormControl
                        size="small"
                        fullWidth>
                        <Select
                          value={currentData.target || "_blank"}
                          onChange={(e) => updateComponentProp("target", e.target.value)}
                          sx={{
                            borderRadius: 2,
                            bgcolor: "#fafbfc",
                            fontSize: "0.875rem",
                            "& .MuiOutlinedInput-notchedOutline": {
                              borderColor: "#e5e7eb",
                              borderWidth: 1,
                            },
                            "&:hover": {
                              bgcolor: "#f9fafb",
                              "& .MuiOutlinedInput-notchedOutline": {
                                borderColor: "#d1d5db",
                              },
                            },
                            "&.Mui-focused": {
                              bgcolor: "white",
                              "& .MuiOutlinedInput-notchedOutline": {
                                borderColor: "#3b82f6",
                                borderWidth: 2,
                              },
                            },
                          }}>
                          <MenuItem value="_blank">新窗口打开</MenuItem>
                          <MenuItem value="_self">当前窗口</MenuItem>
                          <MenuItem value="_parent">父窗口</MenuItem>
                          <MenuItem value="_top">顶层窗口</MenuItem>
                        </Select>
                      </FormControl>
                    </Box>
                  </Stack>
                </AccordionDetails>
              </Accordion>

              {/* 样式设置 */}
              <Accordion
                disableGutters
                elevation={0}
                sx={{
                  bgcolor: "transparent",
                  "&:before": { display: "none" },
                  "& .MuiAccordionSummary-root": {
                    bgcolor: "white",
                    borderBottom: "1px solid #f0f0f0",
                    minHeight: 56,
                    "& .MuiAccordionSummary-content": {
                      alignItems: "center",
                      gap: 1,
                    },
                  },
                  "& .MuiAccordionDetails-root": {
                    bgcolor: "white",
                    pt: 3,
                    pb: 2,
                    px: 3,
                  },
                }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <ColorIcon sx={{ color: "#10b981", fontSize: 20 }} />
                  <Typography
                    fontWeight={600}
                    sx={{ color: "#1a1a1a" }}>
                    颜色设置
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Stack spacing={3}>
                    {/* 文字颜色 */}
                    <Box>
                      <Typography
                        variant="body2"
                        fontWeight={500}
                        sx={{
                          mb: 1.5,
                          color: "#374151",
                          fontSize: "0.875rem",
                        }}>
                        文字颜色
                      </Typography>
                      <Stack
                        direction="row"
                        spacing={1.5}
                        alignItems="center">
                        <Box
                          onClick={() => {
                            const input = document.createElement("input");
                            input.type = "color";
                            input.value = currentData.color || "#ffffff";
                            input.onchange = (e) => {
                              const target = e.target as HTMLInputElement;
                              updateComponentProp("color", target.value);
                            };
                            input.click();
                          }}
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2,
                            cursor: "pointer",
                            backgroundColor: currentData.color || "#ffffff",
                            border: "2px solid white",
                            boxShadow: "0 0 0 1px #e5e7eb, 0 2px 4px rgba(0, 0, 0, 0.1)",
                            transition: "all 0.15s ease",
                            "&:hover": {
                              transform: "scale(1.1)",
                              boxShadow: "0 0 0 2px #3b82f6, 0 4px 8px rgba(0, 0, 0, 0.15)",
                            },
                          }}
                        />
                        <TextField
                          size="small"
                          value={currentData.color || "#ffffff"}
                          onChange={(e) => updateComponentProp("color", e.target.value)}
                          placeholder="#ffffff"
                          sx={{
                            flex: 1,
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 2,
                              bgcolor: "#fafbfc",
                              fontSize: "0.875rem",
                              fontFamily: "Monaco, 'Courier New', monospace",
                              "& fieldset": {
                                borderColor: "#e5e7eb",
                                borderWidth: 1,
                              },
                              "&:hover": {
                                bgcolor: "#f9fafb",
                                "& fieldset": {
                                  borderColor: "#d1d5db",
                                },
                              },
                              "&.Mui-focused": {
                                bgcolor: "white",
                                "& fieldset": {
                                  borderColor: "#3b82f6",
                                  borderWidth: 2,
                                },
                              },
                            },
                          }}
                        />
                      </Stack>
                    </Box>

                    {/* 背景颜色 */}
                    <Box>
                      <Typography
                        variant="body2"
                        fontWeight={500}
                        sx={{
                          mb: 1.5,
                          color: "#374151",
                          fontSize: "0.875rem",
                        }}>
                        背景颜色
                      </Typography>
                      <Stack
                        direction="row"
                        spacing={1.5}
                        alignItems="center">
                        <Box
                          onClick={() => {
                            const input = document.createElement("input");
                            input.type = "color";
                            input.value = currentData.backgroundColor || "#4f46e5";
                            input.onchange = (e) => {
                              const target = e.target as HTMLInputElement;
                              updateComponentProp("backgroundColor", target.value);
                            };
                            input.click();
                          }}
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2,
                            cursor: "pointer",
                            backgroundColor: currentData.backgroundColor || "#4f46e5",
                            border: "2px solid white",
                            boxShadow: "0 0 0 1px #e5e7eb, 0 2px 4px rgba(0, 0, 0, 0.1)",
                            transition: "all 0.15s ease",
                            "&:hover": {
                              transform: "scale(1.1)",
                              boxShadow: "0 0 0 2px #3b82f6, 0 4px 8px rgba(0, 0, 0, 0.15)",
                            },
                          }}
                        />
                        <TextField
                          size="small"
                          value={currentData.backgroundColor || "#4f46e5"}
                          onChange={(e) => updateComponentProp("backgroundColor", e.target.value)}
                          placeholder="#4f46e5"
                          sx={{
                            flex: 1,
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 2,
                              bgcolor: "#fafbfc",
                              fontSize: "0.875rem",
                              fontFamily: "Monaco, 'Courier New', monospace",
                              "& fieldset": {
                                borderColor: "#e5e7eb",
                                borderWidth: 1,
                              },
                              "&:hover": {
                                bgcolor: "#f9fafb",
                                "& fieldset": {
                                  borderColor: "#d1d5db",
                                },
                              },
                              "&.Mui-focused": {
                                bgcolor: "white",
                                "& fieldset": {
                                  borderColor: "#3b82f6",
                                  borderWidth: 2,
                                },
                              },
                            },
                          }}
                        />
                      </Stack>
                    </Box>
                  </Stack>
                </AccordionDetails>
              </Accordion>

              {/* 尺寸和形状 */}
              <Accordion
                disableGutters
                elevation={0}
                sx={{
                  bgcolor: "transparent",
                  "&:before": { display: "none" },
                  "& .MuiAccordionSummary-root": {
                    bgcolor: "white",
                    borderBottom: "1px solid #f0f0f0",
                    minHeight: 56,
                    "& .MuiAccordionSummary-content": {
                      alignItems: "center",
                      gap: 1,
                    },
                  },
                  "& .MuiAccordionDetails-root": {
                    bgcolor: "white",
                    pt: 3,
                    pb: 2,
                    px: 3,
                  },
                }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <SettingsIcon sx={{ color: "#f59e0b", fontSize: 20 }} />
                  <Typography
                    fontWeight={600}
                    sx={{ color: "#1a1a1a" }}>
                    尺寸和形状
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Stack spacing={3}>
                    {/* 按钮宽度 */}
                    <Box>
                      <Typography
                        variant="body2"
                        fontWeight={500}
                        sx={{
                          mb: 1.5,
                          color: "#374151",
                          fontSize: "0.875rem",
                        }}>
                        按钮宽度
                      </Typography>
                      <RadioGroup
                        value={currentData.width || "100%"}
                        onChange={(e) => updateComponentProp("width", e.target.value)}
                        row
                        sx={{ gap: 3 }}>
                        <FormControlLabel
                          value="100%"
                          control={
                            <Radio
                              size="small"
                              sx={{
                                color: "#d1d5db",
                                "&.Mui-checked": {
                                  color: "#3b82f6",
                                },
                                "& .MuiSvgIcon-root": {
                                  fontSize: 20,
                                },
                              }}
                            />
                          }
                          label={
                            <Typography
                              fontSize="0.875rem"
                              color="#374151"
                              fontWeight={500}>
                              全宽
                            </Typography>
                          }
                          sx={{
                            mx: 0,
                            "& .MuiFormControlLabel-label": {
                              ml: 0.5,
                            },
                          }}
                        />
                        <FormControlLabel
                          value="auto"
                          control={
                            <Radio
                              size="small"
                              sx={{
                                color: "#d1d5db",
                                "&.Mui-checked": {
                                  color: "#3b82f6",
                                },
                                "& .MuiSvgIcon-root": {
                                  fontSize: 20,
                                },
                              }}
                            />
                          }
                          label={
                            <Typography
                              fontSize="0.875rem"
                              color="#374151"
                              fontWeight={500}>
                              自适应
                            </Typography>
                          }
                          sx={{
                            mx: 0,
                            "& .MuiFormControlLabel-label": {
                              ml: 0.5,
                            },
                          }}
                        />
                      </RadioGroup>
                    </Box>

                    {/* 边框圆角 */}
                    <Box>
                      <Typography
                        variant="body2"
                        fontWeight={500}
                        sx={{
                          mb: 1.5,
                          color: "#374151",
                          fontSize: "0.875rem",
                        }}>
                        边框圆角
                      </Typography>
                      <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center">
                        <TextField
                          size="small"
                          value={currentData.borderRadius || 8}
                          onChange={(e) => updateComponentProp("borderRadius", Number(e.target.value))}
                          type="number"
                          sx={{
                            width: 100,
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 2,
                              bgcolor: "#fafbfc",
                              fontSize: "0.875rem",
                              "& fieldset": {
                                borderColor: "#e5e7eb",
                                borderWidth: 1,
                              },
                              "&:hover": {
                                bgcolor: "#f9fafb",
                                "& fieldset": {
                                  borderColor: "#d1d5db",
                                },
                              },
                              "&.Mui-focused": {
                                bgcolor: "white",
                                "& fieldset": {
                                  borderColor: "#3b82f6",
                                  borderWidth: 2,
                                },
                              },
                            },
                          }}
                        />
                        <IconButton
                          size="small"
                          onClick={() =>
                            updateComponentProp("borderRadius", Math.max(0, (currentData.borderRadius || 8) - 1))
                          }
                          sx={{
                            bgcolor: "#f3f4f6",
                            border: "1px solid #e5e7eb",
                            borderRadius: 2,
                            width: 32,
                            height: 32,
                            color: "#6b7280",
                            "&:hover": {
                              bgcolor: "#e5e7eb",
                              color: "#374151",
                              transform: "scale(1.05)",
                            },
                            transition: "all 0.15s ease",
                          }}>
                          <Typography
                            fontSize="16px"
                            fontWeight={500}>
                            -
                          </Typography>
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => updateComponentProp("borderRadius", (currentData.borderRadius || 8) + 1)}
                          sx={{
                            bgcolor: "#f3f4f6",
                            border: "1px solid #e5e7eb",
                            borderRadius: 2,
                            width: 32,
                            height: 32,
                            color: "#6b7280",
                            "&:hover": {
                              bgcolor: "#e5e7eb",
                              color: "#374151",
                              transform: "scale(1.05)",
                            },
                            transition: "all 0.15s ease",
                          }}>
                          <Typography
                            fontSize="16px"
                            fontWeight={500}>
                            +
                          </Typography>
                        </IconButton>
                      </Stack>
                    </Box>
                  </Stack>
                </AccordionDetails>
              </Accordion>
            </Box>
          )}
        </Box>

        {/* 底部操作 */}
        <Box
          sx={{
            borderTop: "1px solid rgba(0, 0, 0, 0.06)",
            bgcolor: "white",
            p: 3,
          }}>
          <Button
            variant="outlined"
            fullWidth
            size="medium"
            onClick={() => {
              // 重置为默认值
              if (componentId) {
                const component = editorStore.components[componentId];
                if (component) {
                  component.data = {
                    ...component.data,
                    label: "按钮",
                    href: "https://react.email",
                    target: "_blank",
                    width: "100%",
                    color: "#ffffff",
                    backgroundColor: "#4f46e5",
                    borderRadius: 8,
                  };
                }
              }
            }}
            sx={{
              borderRadius: 2,
              py: 1.5,
              fontWeight: 500,
              fontSize: "0.875rem",
              borderColor: "#e5e7eb",
              color: "#6b7280",
              bgcolor: "#fafbfc",
              transition: "all 0.15s ease",
              "&:hover": {
                borderColor: "#d1d5db",
                bgcolor: "#f3f4f6",
                color: "#374151",
                transform: "translateY(-1px)",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
              },
            }}>
            重置为默认值
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
