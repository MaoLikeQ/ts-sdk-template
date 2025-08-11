import {
  Drawer,
  Box,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Stack,
  Divider,
  IconButton,
  Slider,
  FormControlLabel,
  RadioGroup,
  Radio,
} from "@/common/mui";
import { ExpandMore, Close } from "@/common/mui/icons";
import editorStore from "@/store/editorStore";
import { useSnapshot } from "valtio";

interface ButtonSettingProps {
  /** 是否显示设置面板 */
  open: boolean;
  /** 关闭回调 */
  onClose: () => void;
  /** 当前选中的组件ID */
  componentId?: string;
}

export default function ButtonSetting({ open, onClose, componentId }: ButtonSettingProps) {
  const snap = useSnapshot(editorStore);

  // 获取当前组件的数据
  const currentComponent = componentId ? snap.components[componentId] : null;
  const currentData = currentComponent?.data || {};

  // 更新组件属性
  const updateComponentProp = (key: string, value: any) => {
    if (!componentId) return;

    const component = editorStore.components[componentId];
    if (component) {
      component.data[key] = value;
    }
  };

  // 预设颜色
  const presetColors = [
    "#1976d2",
    "#dc004e",
    "#9c27b0",
    "#673ab7",
    "#3f51b5",
    "#2196f3",
    "#03a9f4",
    "#00bcd4",
    "#009688",
    "#4caf50",
    "#8bc34a",
    "#cddc39",
    "#ffeb3b",
    "#ffc107",
    "#ff9800",
    "#ff5722",
    "#795548",
    "#607d8b",
    "#000000",
    "#ffffff",
  ];

  // 字体选项
  const fontFamilies = [
    { value: "system-ui, -apple-system, sans-serif", label: "系统默认" },
    { value: "Arial, sans-serif", label: "Arial" },
    { value: "Helvetica, sans-serif", label: "Helvetica" },
    { value: '"Times New Roman", serif', label: "Times New Roman" },
    { value: "Georgia, serif", label: "Georgia" },
    { value: '"Courier New", monospace', label: "Courier New" },
  ];

  // 字体粗细选项
  const fontWeights = [
    { value: 300, label: "细体" },
    { value: 400, label: "正常" },
    { value: 500, label: "中等" },
    { value: 600, label: "半粗体" },
    { value: 700, label: "粗体" },
    { value: 800, label: "超粗体" },
  ];

  return (
    <Drawer
      key={`button-setting-${componentId}`}
      anchor="left"
      open={open}
      onClose={onClose}
      keepMounted={false}
      sx={{
        "& .MuiDrawer-paper": {
          width: 380,
          boxSizing: "border-box",
        },
      }}>
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        {/* 头部 */}
        <Box
          sx={{
            p: 2,
            borderBottom: 1,
            borderColor: "divider",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}>
          <Typography
            variant="h6"
            fontWeight={600}>
            按钮设置
          </Typography>
          <IconButton
            onClick={onClose}
            size="small">
            <Close />
          </IconButton>
        </Box>

        {/* 设置内容 */}
        <Box sx={{ flex: 1, overflow: "auto", p: 1 }}>
          {!componentId ? (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                height: "200px",
                color: "text.secondary",
              }}>
              <Typography>请选择一个按钮组件</Typography>
            </Box>
          ) : (
            <Stack spacing={1}>
              {/* 基础设置 */}
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography fontWeight={600}>基础设置</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Stack spacing={2}>
                    {/* 按钮文本 */}
                    <TextField
                      label="按钮文本"
                      size="small"
                      fullWidth
                      value={currentData.label || "按钮"}
                      onChange={(e) => updateComponentProp("label", e.target.value)}
                    />

                    {/* 跳转链接 */}
                    <TextField
                      label="跳转链接"
                      size="small"
                      fullWidth
                      value={currentData.href || "https://react.email"}
                      onChange={(e) => updateComponentProp("href", e.target.value)}
                      placeholder="https://example.com"
                    />

                    {/* 跳转方式 */}
                    <FormControl
                      size="small"
                      fullWidth>
                      <InputLabel>跳转方式</InputLabel>
                      <Select
                        value={currentData.target || "_blank"}
                        label="跳转方式"
                        onChange={(e) => updateComponentProp("target", e.target.value)}>
                        <MenuItem value="_blank">新窗口打开</MenuItem>
                        <MenuItem value="_self">当前窗口</MenuItem>
                        <MenuItem value="_parent">父窗口</MenuItem>
                        <MenuItem value="_top">顶层窗口</MenuItem>
                      </Select>
                    </FormControl>
                  </Stack>
                </AccordionDetails>
              </Accordion>

              {/* 样式设置 */}
              <Accordion defaultExpanded>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography fontWeight={600}>样式设置</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Stack spacing={3}>
                    {/* 按钮宽度 */}
                    <Box>
                      <Typography
                        variant="body2"
                        gutterBottom>
                        按钮宽度
                      </Typography>
                      <FormControl component="fieldset">
                        <RadioGroup
                          value={currentData.width || "100%"}
                          onChange={(e) => updateComponentProp("width", e.target.value)}
                          row>
                          <FormControlLabel
                            value="100%"
                            control={<Radio size="small" />}
                            label="全宽"
                          />
                          <FormControlLabel
                            value="auto"
                            control={<Radio size="small" />}
                            label="自适应"
                          />
                        </RadioGroup>
                      </FormControl>
                    </Box>

                    {/* 文字颜色 */}
                    <Box>
                      <Typography
                        variant="body2"
                        gutterBottom>
                        文字颜色
                      </Typography>
                      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1 }}>
                        {presetColors.map((color) => (
                          <Box
                            key={color}
                            onClick={() => updateComponentProp("color", color)}
                            sx={{
                              width: 24,
                              height: 24,
                              backgroundColor: color,
                              border: currentData.color === color ? "2px solid #1976d2" : "1px solid #ccc",
                              borderRadius: 1,
                              cursor: "pointer",
                              "&:hover": { transform: "scale(1.1)" },
                            }}
                          />
                        ))}
                      </Box>
                      <TextField
                        size="small"
                        label="自定义颜色"
                        value={currentData.color || "rgb(255,255,255)"}
                        onChange={(e) => updateComponentProp("color", e.target.value)}
                        placeholder="#ffffff"
                      />
                    </Box>

                    {/* 背景颜色 */}
                    <Box>
                      <Typography
                        variant="body2"
                        gutterBottom>
                        背景颜色
                      </Typography>
                      <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap", mb: 1 }}>
                        {presetColors.map((color) => (
                          <Box
                            key={color}
                            onClick={() => updateComponentProp("backgroundColor", color)}
                            sx={{
                              width: 24,
                              height: 24,
                              backgroundColor: color,
                              border: currentData.backgroundColor === color ? "2px solid #1976d2" : "1px solid #ccc",
                              borderRadius: 1,
                              cursor: "pointer",
                              "&:hover": { transform: "scale(1.1)" },
                            }}
                          />
                        ))}
                      </Box>
                      <TextField
                        size="small"
                        label="自定义背景色"
                        value={currentData.backgroundColor || "rgb(79,70,229)"}
                        onChange={(e) => updateComponentProp("backgroundColor", e.target.value)}
                        placeholder="#1976d2"
                      />
                    </Box>
                  </Stack>
                </AccordionDetails>
              </Accordion>

              {/* 字体设置 */}
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMore />}>
                  <Typography fontWeight={600}>字体设置</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Stack spacing={2}>
                    {/* 字体家族 */}
                    <FormControl
                      size="small"
                      fullWidth>
                      <InputLabel>字体</InputLabel>
                      <Select
                        value={currentData.fontFamily || "system-ui, -apple-system, sans-serif"}
                        label="字体"
                        onChange={(e) => updateComponentProp("fontFamily", e.target.value)}>
                        {fontFamilies.map((font) => (
                          <MenuItem
                            key={font.value}
                            value={font.value}>
                            {font.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>

                    {/* 字体粗细 */}
                    <FormControl
                      size="small"
                      fullWidth>
                      <InputLabel>字体粗细</InputLabel>
                      <Select
                        value={currentData.fontWeight || 600}
                        label="字体粗细"
                        onChange={(e) => updateComponentProp("fontWeight", e.target.value)}>
                        {fontWeights.map((weight) => (
                          <MenuItem
                            key={weight.value}
                            value={weight.value}>
                            {weight.label}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>

                    {/* 行高 */}
                    <Box>
                      <Typography
                        variant="body2"
                        gutterBottom>
                        行高: {currentData.lineHeight || 1.5}
                      </Typography>
                      <Slider
                        value={currentData.lineHeight || 1.5}
                        onChange={(_, value) => updateComponentProp("lineHeight", value)}
                        min={1}
                        max={3}
                        step={0.1}
                        marks
                        valueLabelDisplay="auto"
                      />
                    </Box>

                    {/* 字间距 */}
                    <Box>
                      <Typography
                        variant="body2"
                        gutterBottom>
                        字间距: {currentData.letterSpacing || "normal"}
                      </Typography>
                      <Slider
                        value={currentData.letterSpacing === "normal" ? 0 : parseFloat(currentData.letterSpacing) || 0}
                        onChange={(_, value) =>
                          updateComponentProp("letterSpacing", value === 0 ? "normal" : `${value}px`)
                        }
                        min={-2}
                        max={5}
                        step={0.1}
                        marks
                        valueLabelDisplay="auto"
                      />
                    </Box>
                  </Stack>
                </AccordionDetails>
              </Accordion>
            </Stack>
          )}
        </Box>

        {/* 底部操作 */}
        <Divider />
        <Box sx={{ p: 2 }}>
          <Button
            variant="outlined"
            fullWidth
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
                    color: "rgb(255,255,255)",
                    backgroundColor: "rgb(79,70,229)",
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    fontWeight: 600,
                    lineHeight: 1.5,
                    letterSpacing: "normal",
                    padding: 12,
                    borderRadius: 8,
                  };
                }
              }
            }}>
            重置为默认值
          </Button>
        </Box>
      </Box>
    </Drawer>
  );
}
