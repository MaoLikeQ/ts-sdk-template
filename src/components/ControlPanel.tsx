import React, { useState, useCallback, useRef } from "react";
import {
  Box,
  Typography,
  Button,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  ListItemIcon,
  Divider,
  Chip,
  IconButton,
  Alert,
  Paper,
  Card,
  CardContent,
  CardActions,
  ExpandMoreIcon,
  SaveIcon,
  PreviewIcon,
  UploadIcon,
  DownloadIcon,
  ShareIcon,
  SettingsIcon,
  ImageIcon,
  LinkIcon,
  ColorIcon,
  EmailIcon,
  DeleteIcon,
} from "@/common/mui";
import { ControlPanelProps } from "@/types/email-editor";

/**
 * 右侧操作区域组件
 */
export const ControlPanel: React.FC<ControlPanelProps> = ({
  template,
  onTemplateChange,
  onSave,
  onPreview,
  uploadConfig,
}) => {
  const [templateName, setTemplateName] = useState(template.name || "");
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 处理模板名称变化
  const handleNameChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const newName = event.target.value;
      setTemplateName(newName);
      onTemplateChange({
        ...template,
        name: newName,
        updatedAt: new Date(),
      });
    },
    [template, onTemplateChange]
  );

  // 处理文件上传
  const handleFileUpload = useCallback(
    async (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (!file) return;

      setUploadError(null);

      // 验证文件类型
      if (uploadConfig?.allowedTypes && !uploadConfig.allowedTypes.includes(file.type)) {
        setUploadError("不支持的文件类型");
        return;
      }

      // 验证文件大小
      if (uploadConfig?.maxSize && file.size > uploadConfig.maxSize) {
        setUploadError(`文件大小超过限制（${Math.round(uploadConfig.maxSize / 1024 / 1024)}MB）`);
        return;
      }

      try {
        // 这里可以集成实际的文件上传逻辑
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          // 插入图片到模板中
          const imgTag = `<img src="${result}" alt="上传的图片" style="max-width: 100%; height: auto;" />`;
          const newContent = template.content + imgTag;
          onTemplateChange({
            ...template,
            content: newContent,
            updatedAt: new Date(),
          });
        };
        reader.readAsDataURL(file);
      } catch (error) {
        setUploadError("文件上传失败");
      }

      // 清空文件输入
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
    [template, onTemplateChange, uploadConfig]
  );

  // 插入常用元素
  const insertElement = useCallback(
    (elementHtml: string) => {
      const newContent = template.content + elementHtml;
      onTemplateChange({
        ...template,
        content: newContent,
        updatedAt: new Date(),
      });
    },
    [template, onTemplateChange]
  );

  // 导出HTML
  const exportHTML = useCallback(() => {
    const blob = new Blob([template.content], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${template.name || "email-template"}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [template]);

  // 预设模板
  const presetTemplates = [
    {
      name: "简单通知",
      content: `
        <div style="max-width: 600px; margin: 0 auto; padding: 20px; font-family: Arial, sans-serif;">
          <h2 style="color: #333;">通知标题</h2>
          <p style="color: #666; line-height: 1.6;">这是一个简单的通知邮件模板。</p>
        </div>
      `,
    },
    {
      name: "营销邮件",
      content: `
        <div style="max-width: 600px; margin: 0 auto; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 40px 20px;">
          <h1 style="text-align: center; margin-bottom: 30px;">特别优惠！</h1>
          <p style="text-align: center; font-size: 18px; margin-bottom: 30px;">限时优惠，不要错过！</p>
          <div style="text-align: center;">
            <a href="#" style="background: #ff6b6b; color: white; padding: 15px 30px; text-decoration: none; border-radius: 25px; display: inline-block;">立即购买</a>
          </div>
        </div>
      `,
    },
  ];

  // 常用元素
  const commonElements = [
    {
      name: "标题",
      html: '<h2 style="color: #333; margin: 20px 0;">标题文本</h2>',
      icon: <ColorIcon />,
    },
    {
      name: "段落",
      html: '<p style="color: #666; line-height: 1.6; margin: 15px 0;">段落文本内容</p>',
      icon: <ColorIcon />,
    },
    {
      name: "按钮",
      html: '<div style="text-align: center; margin: 30px 0;"><a href="#" style="background-color: #1976d2; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; display: inline-block;">点击按钮</a></div>',
      icon: <LinkIcon />,
    },
    {
      name: "分割线",
      html: '<hr style="border: none; border-top: 2px solid #e0e0e0; margin: 30px 0;" />',
      icon: <ColorIcon />,
    },
  ];

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* 头部操作区 */}
      <Box sx={{ p: 2, borderBottom: "1px solid #e0e0e0" }}>
        <Typography
          variant="h6"
          gutterBottom
          sx={{ fontSize: "16px" }}>
          操作面板
        </Typography>

        <TextField
          fullWidth
          size="small"
          label="模板名称"
          value={templateName}
          onChange={handleNameChange}
          sx={{ mb: 2 }}
        />

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={onSave}
            size="small">
            保存
          </Button>
          <Button
            fullWidth
            variant="outlined"
            startIcon={<PreviewIcon />}
            onClick={onPreview}
            size="small">
            预览
          </Button>
        </Box>
      </Box>

      {/* 滚动内容区 */}
      <Box sx={{ flex: 1, overflow: "auto" }}>
        {/* 文件上传 */}
        <Accordion defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle2">文件上传</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleFileUpload}
              />
              <Button
                fullWidth
                variant="outlined"
                startIcon={<UploadIcon />}
                onClick={() => fileInputRef.current?.click()}
                sx={{ mb: 1 }}>
                上传图片
              </Button>
              {uploadError && (
                <Alert
                  severity="error"
                  sx={{ mt: 1 }}>
                  {uploadError}
                </Alert>
              )}
              <Typography
                variant="caption"
                color="textSecondary">
                支持 JPG、PNG、GIF、WebP 格式，最大 5MB
              </Typography>
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* 常用元素 */}
        <Accordion defaultExpanded>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle2">常用元素</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <List dense>
              {commonElements.map((element, index) => (
                <ListItem
                  key={index}
                  disablePadding>
                  <ListItemButton onClick={() => insertElement(element.html)}>
                    <ListItemIcon sx={{ minWidth: 36 }}>{element.icon}</ListItemIcon>
                    <ListItemText
                      primary={element.name}
                      primaryTypographyProps={{ fontSize: "14px" }}
                    />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </AccordionDetails>
        </Accordion>

        {/* 预设模板 */}
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle2">预设模板</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box>
              {presetTemplates.map((preset, index) => (
                <Card
                  key={index}
                  sx={{ mb: 2 }}>
                  <CardContent sx={{ pb: 1 }}>
                    <Typography
                      variant="subtitle2"
                      gutterBottom>
                      {preset.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      color="textSecondary">
                      点击使用此模板
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ pt: 0 }}>
                    <Button
                      size="small"
                      onClick={() =>
                        onTemplateChange({
                          ...template,
                          content: preset.content,
                          name: preset.name,
                          updatedAt: new Date(),
                        })
                      }>
                      使用模板
                    </Button>
                  </CardActions>
                </Card>
              ))}
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* 工具 */}
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle2">工具</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <List dense>
              <ListItem disablePadding>
                <ListItemButton onClick={exportHTML}>
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <DownloadIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="导出HTML"
                    primaryTypographyProps={{ fontSize: "14px" }}
                  />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <ShareIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="分享链接"
                    primaryTypographyProps={{ fontSize: "14px" }}
                  />
                </ListItemButton>
              </ListItem>
              <ListItem disablePadding>
                <ListItemButton>
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <EmailIcon />
                  </ListItemIcon>
                  <ListItemText
                    primary="发送测试邮件"
                    primaryTypographyProps={{ fontSize: "14px" }}
                  />
                </ListItemButton>
              </ListItem>
            </List>
          </AccordionDetails>
        </Accordion>
      </Box>

      {/* 底部信息 */}
      <Box sx={{ p: 2, borderTop: "1px solid #e0e0e0", backgroundColor: "#f9f9f9" }}>
        <Typography
          variant="caption"
          color="textSecondary">
          最后修改: {template.updatedAt?.toLocaleString() || "未知"}
        </Typography>
        <br />
        <Typography
          variant="caption"
          color="textSecondary">
          字符数: {template.content.length}
        </Typography>
      </Box>
    </Box>
  );
};
