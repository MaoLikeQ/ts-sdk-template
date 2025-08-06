import React, { useCallback } from "react";
import { Paper, Box, IconButton, Tooltip, Divider, Typography } from "@/common/mui";
import { UndoIcon, RedoIcon, DeleteIcon, PreviewIcon, SaveIcon, SettingsIcon } from "@/common/mui";
import { useDragDropContext } from "@/contexts/DragDropContext";

interface EditorToolbarProps {
  selectedComponentId?: string;
  onPreview: () => void;
  onSave: () => void;
  onDelete: (componentId: string) => void;
  onSettings: () => void;
}

export const EditorToolbar: React.FC<EditorToolbarProps> = ({
  selectedComponentId,
  onPreview,
  onSave,
  onDelete,
  onSettings,
}) => {
  const { canvasState, undo, redo, canUndo, canRedo } = useDragDropContext();

  const handleUndo = useCallback(() => {
    if (canUndo) {
      undo();
    }
  }, [canUndo, undo]);

  const handleRedo = useCallback(() => {
    if (canRedo) {
      redo();
    }
  }, [canRedo, redo]);

  const handleDelete = useCallback(() => {
    if (selectedComponentId) {
      onDelete(selectedComponentId);
    }
  }, [selectedComponentId, onDelete]);

  return (
    <Paper
      elevation={1}
      sx={{
        display: "flex",
        alignItems: "center",
        padding: 1,
        margin: 1,
        borderRadius: 1,
        backgroundColor: "background.paper",
      }}>
      {/* 撤销重做 */}
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Tooltip title={canUndo ? "撤销" : "无法撤销"}>
          <span>
            <IconButton
              onClick={handleUndo}
              size="small"
              disabled={!canUndo}>
              <UndoIcon />
            </IconButton>
          </span>
        </Tooltip>

        <Tooltip title={canRedo ? "重做" : "无法重做"}>
          <span>
            <IconButton
              onClick={handleRedo}
              size="small"
              disabled={!canRedo}>
              <RedoIcon />
            </IconButton>
          </span>
        </Tooltip>
      </Box>

      <Divider
        orientation="vertical"
        flexItem
        sx={{ mx: 1 }}
      />

      {/* 删除选中组件 */}
      <Tooltip title={selectedComponentId ? "删除选中组件" : "未选中组件"}>
        <span>
          <IconButton
            onClick={handleDelete}
            size="small"
            disabled={!selectedComponentId}
            color="error">
            <DeleteIcon />
          </IconButton>
        </span>
      </Tooltip>

      <Divider
        orientation="vertical"
        flexItem
        sx={{ mx: 1 }}
      />

      {/* 预览和保存 */}
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Tooltip title="预览">
          <IconButton
            onClick={onPreview}
            size="small">
            <PreviewIcon />
          </IconButton>
        </Tooltip>

        <Tooltip title="保存">
          <IconButton
            onClick={onSave}
            size="small"
            color="primary">
            <SaveIcon />
          </IconButton>
        </Tooltip>
      </Box>

      <Divider
        orientation="vertical"
        flexItem
        sx={{ mx: 1 }}
      />

      {/* 设置 */}
      <Tooltip title="编辑器设置">
        <IconButton
          onClick={onSettings}
          size="small">
          <SettingsIcon />
        </IconButton>
      </Tooltip>

      {/* 组件计数 */}
      <Box sx={{ ml: "auto", mr: 1 }}>
        <Typography
          variant="caption"
          color="text.secondary">
          组件数: {canvasState.components.length}
        </Typography>
      </Box>
    </Paper>
  );
};
