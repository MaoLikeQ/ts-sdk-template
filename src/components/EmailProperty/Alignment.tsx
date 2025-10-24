import {
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import FormatAlignLeftIcon from "@mui/icons-material/FormatAlignLeft";
import FormatAlignCenterIcon from "@mui/icons-material/FormatAlignCenter";
import FormatAlignRightIcon from "@mui/icons-material/FormatAlignRight";

interface AlignmentProps {
  /** 标签 */
  label: string;
  /** 值 */
  value: "left" | "center" | "right";
  /** 变化回调 */
  onChange: (value: "left" | "center" | "right") => void;
}

export default function Alignment({ label, value, onChange }: AlignmentProps) {
  const handleChange = (
    event: React.MouseEvent<HTMLElement>,
    newAlignment: "left" | "center" | "right"
  ) => {
    if (newAlignment !== null) {
      onChange(newAlignment);
    }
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
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={handleChange}
        aria-label="text alignment"
        size="small"
        >
        <ToggleButton
          value="left"
          aria-label="left aligned">
          <FormatAlignLeftIcon />
        </ToggleButton>
        <ToggleButton
          value="center"
          aria-label="centered">
          <FormatAlignCenterIcon />
        </ToggleButton>
        <ToggleButton
          value="right"
          aria-label="right aligned">
          <FormatAlignRightIcon />
        </ToggleButton>
      </ToggleButtonGroup>
    </Stack>
  );
}