import { Box, Popover, Stack, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { ColorResult, SketchPicker } from "react-color";

interface ColorPickerProps {
  /** 标签 */
  label: string;
  /** 值 */
  value: string;
  /** 变化回调 */
  onChange: (color: string) => void;
}

/**
 * 颜色选择器
 */
export default function ColorPicker({ label, value, onChange }: ColorPickerProps) {
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);

  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleColorChange = (color: ColorResult) => {
    onChange(color.hex);
  };

  return (
    <Stack
      direction="row"
      alignItems="center"
      justifyContent="space-between"
      sx={{
        backgroundColor: "background.paper",
        p: 2,
        borderRadius: 1,
      }}>
      <Typography
        variant="body2"
        sx={{ width: "80px", color: "#666" }}>
        {label}
      </Typography>
      <Box
        onClick={handleClick}
        sx={{
          width: 36,
          height: 36,
          backgroundColor: value,
          outline: "1px solid #ccc",
          cursor: "pointer",
          borderRadius: 1,
        }}
      />
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}>
        <SketchPicker
          color={value}
          onChangeComplete={handleColorChange}
        />
      </Popover>
    </Stack>
  );
}
