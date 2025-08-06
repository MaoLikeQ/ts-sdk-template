import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
  Button,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@/common/mui";
import { ExpandMoreIcon } from "@/common/mui";
import { ComponentInstance } from "@/types/drag-drop";

interface PropsEditorProps {
  component: ComponentInstance | null;
  onPropsChange: (componentId: string, props: Record<string, any>) => void;
  onClose: () => void;
}

export const PropsEditor: React.FC<PropsEditorProps> = ({ component, onPropsChange, onClose }) => {
  const [editingProps, setEditingProps] = useState<Record<string, any>>({});

  useEffect(() => {
    if (component) {
      setEditingProps({ ...component.props });
    }
  }, [component]);

  if (!component) {
    return (
      <Paper sx={{ p: 2, m: 2 }}>
        <Typography
          variant="h6"
          gutterBottom>
          属性编辑器
        </Typography>
        <Typography color="text.secondary">请选择一个组件来编辑其属性</Typography>
      </Paper>
    );
  }

  const handlePropChange = useCallback(
    (key: string, value: any) => {
      const newProps = { ...editingProps, [key]: value };
      setEditingProps(newProps);
    },
    [editingProps]
  );

  const handleSave = useCallback(() => {
    onPropsChange(component.id, editingProps);
    onClose();
  }, [component.id, editingProps, onPropsChange, onClose]);

  const handleCancel = useCallback(() => {
    setEditingProps({ ...component.props });
    onClose();
  }, [component.props, onClose]);

  const renderPropEditor = (key: string, value: any) => {
    const propType = typeof value;

    switch (propType) {
      case "string":
        if (key.includes("color") || key.includes("Color")) {
          return (
            <TextField
              key={key}
              type="color"
              label={key}
              value={value}
              onChange={(e) => handlePropChange(key, e.target.value)}
              fullWidth
              margin="normal"
            />
          );
        }
        return (
          <TextField
            key={key}
            label={key}
            value={value}
            onChange={(e) => handlePropChange(key, e.target.value)}
            fullWidth
            margin="normal"
            multiline={key === "children" || key.includes("content")}
            rows={key === "children" || key.includes("content") ? 3 : 1}
          />
        );

      case "number":
        return (
          <TextField
            key={key}
            label={key}
            type="number"
            value={value}
            onChange={(e) => handlePropChange(key, parseFloat(e.target.value) || 0)}
            fullWidth
            margin="normal"
          />
        );

      case "boolean":
        return (
          <FormControlLabel
            key={key}
            control={
              <Switch
                checked={value}
                onChange={(e) => handlePropChange(key, e.target.checked)}
              />
            }
            label={key}
            sx={{ mt: 1, mb: 1 }}
          />
        );

      case "object":
        if (value && typeof value === "object") {
          return (
            <Box
              key={key}
              sx={{ mt: 2 }}>
              <Typography
                variant="subtitle2"
                gutterBottom>
                {key}
              </Typography>
              <Box sx={{ pl: 2, borderLeft: "2px solid #e0e0e0" }}>
                {Object.entries(value).map(([subKey, subValue]) => (
                  <div key={subKey}>{renderPropEditor(`${key}.${subKey}`, subValue)}</div>
                ))}
              </Box>
            </Box>
          );
        }
        return null;

      default:
        return (
          <TextField
            key={key}
            label={key}
            value={String(value)}
            onChange={(e) => handlePropChange(key, e.target.value)}
            fullWidth
            margin="normal"
          />
        );
    }
  };

  const { commonProps, styleProps, otherProps } = useMemo(() => {
    const common = ["children", "style", "href", "src", "alt", "width", "height"];
    const style = editingProps.style ? Object.keys(editingProps.style) : [];
    const other = Object.keys(editingProps).filter((key) => !common.includes(key) && key !== "style");
    return { commonProps: common, styleProps: style, otherProps: other };
  }, [editingProps]);

  return (
    <Paper sx={{ p: 2, m: 2, maxHeight: "80vh", overflow: "auto" }}>
      <Typography
        variant="h6"
        gutterBottom>
        编辑 {component.name}
      </Typography>

      <Divider sx={{ my: 2 }} />

      {/* 常用属性 */}
      <Accordion defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography variant="subtitle1">常用属性</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {commonProps.map((key) => {
            if (key === "style") return null;
            const value = editingProps[key];
            if (value !== undefined) {
              return renderPropEditor(key, value);
            }
            return null;
          })}
        </AccordionDetails>
      </Accordion>

      {/* 样式属性 */}
      {styleProps.length > 0 && (
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1">样式属性</Typography>
          </AccordionSummary>
          <AccordionDetails>
            {styleProps.map((key) => {
              const value = editingProps.style[key];
              return (
                <TextField
                  key={key}
                  label={key}
                  value={value}
                  onChange={(e) => {
                    const newStyle = { ...editingProps.style, [key]: e.target.value };
                    handlePropChange("style", newStyle);
                  }}
                  fullWidth
                  margin="normal"
                />
              );
            })}
          </AccordionDetails>
        </Accordion>
      )}

      {/* 其他属性 */}
      {otherProps.length > 0 && (
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1">其他属性</Typography>
          </AccordionSummary>
          <AccordionDetails>
            {otherProps.map((key) => {
              const value = editingProps[key];
              return renderPropEditor(key, value);
            })}
          </AccordionDetails>
        </Accordion>
      )}

      {/* 操作按钮 */}
      <Box sx={{ display: "flex", gap: 1, mt: 3 }}>
        <Button
          variant="contained"
          onClick={handleSave}>
          保存
        </Button>
        <Button
          variant="outlined"
          onClick={handleCancel}>
          取消
        </Button>
      </Box>
    </Paper>
  );
};
