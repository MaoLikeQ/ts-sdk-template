import React, { useState, useRef } from "react";
import { Box, IconButton, Tooltip, Menu, MenuItem, Snackbar, Alert } from "@/common/mui";
import {
  Download as DownloadIcon,
  Upload as UploadIcon,
  Preview as PreviewIcon,
  Code as CodeIcon,
  Html as HtmlIcon,
} from "@mui/icons-material";

interface ExportImportToolbarProps {
  onExportHTML: () => Promise<string>;
  onExportJSON: () => Promise<string>;
  onImportJSON: (data: string | object) => void;
  onPreview: () => void;
}

export const ExportImportToolbar: React.FC<ExportImportToolbarProps> = ({
  onExportHTML,
  onExportJSON,
  onImportJSON,
  onPreview,
}) => {
  const [exportMenuAnchor, setExportMenuAnchor] = useState<null | HTMLElement>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExportHTML = async () => {
    try {
      const html = await onExportHTML();
      downloadFile(html, `email-${Date.now()}.html`, "text/html");
      setMessage({ type: "success", text: "HTML 导出成功!" });
    } catch (error: any) {
      setMessage({ type: "error", text: `导出失败: ${error.message}` });
    }
    setExportMenuAnchor(null);
  };

  const handleExportJSON = async () => {
    try {
      const json = await onExportJSON();
      downloadFile(json, `email-${Date.now()}.json`, "application/json");
      setMessage({ type: "success", text: "JSON 导出成功!" });
    } catch (error: any) {
      setMessage({ type: "error", text: `导出失败: ${error.message}` });
    }
    setExportMenuAnchor(null);
  };

  const handleImportFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const jsonData = JSON.parse(content);
        onImportJSON(jsonData);
        setMessage({ type: "success", text: "导入成功!" });
      } catch (error: any) {
        setMessage({ type: "error", text: `导入失败: ${error.message}` });
      }
    };
    reader.readAsText(file);

    // 重置文件输入
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        {/* 预览按钮 */}
        <Tooltip title="预览邮件">
          <IconButton
            onClick={onPreview}
            size="small">
            <PreviewIcon />
          </IconButton>
        </Tooltip>

        {/* 导出按钮 */}
        <Tooltip title="导出邮件">
          <IconButton
            onClick={(e) => setExportMenuAnchor(e.currentTarget)}
            size="small">
            <DownloadIcon />
          </IconButton>
        </Tooltip>

        {/* 导入按钮 */}
        <Tooltip title="导入 JSON 文件">
          <IconButton
            onClick={() => fileInputRef.current?.click()}
            size="small">
            <UploadIcon />
          </IconButton>
        </Tooltip>
      </Box>

      {/* 导出菜单 */}
      <Menu
        anchorEl={exportMenuAnchor}
        open={Boolean(exportMenuAnchor)}
        onClose={() => setExportMenuAnchor(null)}>
        <MenuItem onClick={handleExportHTML}>
          <HtmlIcon sx={{ mr: 1 }} />
          导出 HTML
        </MenuItem>
        <MenuItem onClick={handleExportJSON}>
          <CodeIcon sx={{ mr: 1 }} />
          导出 JSON
        </MenuItem>
      </Menu>

      {/* 文件输入 */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImportFile}
        style={{ display: "none" }}
      />

      {/* 消息提示 */}
      <Snackbar
        open={!!message}
        autoHideDuration={3000}
        onClose={() => setMessage(null)}>
        <Alert
          severity={message?.type}
          onClose={() => setMessage(null)}>
          {message?.text}
        </Alert>
      </Snackbar>
    </>
  );
};
