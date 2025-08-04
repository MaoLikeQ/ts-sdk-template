import React, { useState, useCallback, useRef, useEffect } from "react";
import {
  Box,
  Toolbar,
  IconButton,
  Typography,
  TextField,
  Button,
  Tooltip,
  Tabs,
  Tab,
  Divider,
  CodeIcon,
  PreviewIcon,
  SaveIcon,
  UndoIcon,
  RedoIcon,
  BoldIcon,
  ItalicIcon,
  UnderlineIcon,
} from "@/common/mui";
import { EditorAreaProps } from "@/types/email-editor";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`editor-tabpanel-${index}`}
      aria-labelledby={`editor-tab-${index}`}
      {...other}
      style={{ height: "100%", display: value === index ? "flex" : "none", flexDirection: "column" }}>
      {value === index && children}
    </div>
  );
}

/**
 * 左侧编辑区域组件
 */
export const EditorArea: React.FC<EditorAreaProps> = ({ template, onContentChange, config }) => {
  const [activeTab, setActiveTab] = useState(0);
  const [htmlContent, setHtmlContent] = useState(template.content);
  const [undoStack, setUndoStack] = useState<string[]>([template.content]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // 处理标签页切换
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  // 处理HTML内容变化
  const handleHtmlChange = useCallback(
    (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newContent = event.target.value;
      setHtmlContent(newContent);

      // 添加到撤销栈
      const newUndoStack = undoStack.slice(0, currentIndex + 1);
      newUndoStack.push(newContent);
      setUndoStack(newUndoStack);
      setCurrentIndex(newUndoStack.length - 1);
      setRedoStack([]);

      // 通知父组件内容变化
      onContentChange(newContent);
    },
    [undoStack, currentIndex, onContentChange]
  );

  // 撤销操作
  const handleUndo = useCallback(() => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      const content = undoStack[newIndex];
      setHtmlContent(content);
      setCurrentIndex(newIndex);

      // 添加到重做栈
      setRedoStack([...redoStack, undoStack[currentIndex]]);

      onContentChange(content);
    }
  }, [currentIndex, undoStack, redoStack, onContentChange]);

  // 重做操作
  const handleRedo = useCallback(() => {
    if (redoStack.length > 0) {
      const content = redoStack[redoStack.length - 1];
      setHtmlContent(content);

      // 更新撤销栈
      const newUndoStack = [...undoStack];
      newUndoStack[currentIndex + 1] = content;
      setUndoStack(newUndoStack);
      setCurrentIndex(currentIndex + 1);

      // 更新重做栈
      setRedoStack(redoStack.slice(0, -1));

      onContentChange(content);
    }
  }, [redoStack, undoStack, currentIndex, onContentChange]);

  // 插入文本格式
  const insertFormat = useCallback(
    (tag: string) => {
      if (!textareaRef.current) return;

      const textarea = textareaRef.current;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const selectedText = htmlContent.substring(start, end);
      const beforeText = htmlContent.substring(0, start);
      const afterText = htmlContent.substring(end);

      let newContent = "";
      if (selectedText) {
        newContent = `${beforeText}<${tag}>${selectedText}</${tag}>${afterText}`;
      } else {
        newContent = `${beforeText}<${tag}></${tag}>${afterText}`;
      }

      setHtmlContent(newContent);
      onContentChange(newContent);

      // 设置光标位置
      setTimeout(() => {
        const newPosition = selectedText ? end + tag.length * 2 + 5 : start + tag.length + 2;
        textarea.setSelectionRange(newPosition, newPosition);
        textarea.focus();
      }, 0);
    },
    [htmlContent, onContentChange]
  );

  // 监听模板变化
  useEffect(() => {
    if (template.content !== htmlContent) {
      setHtmlContent(template.content);
      setUndoStack([template.content]);
      setCurrentIndex(0);
      setRedoStack([]);
    }
  }, [template.content]);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* 工具栏 */}
      {config.theme?.showToolbar !== false && (
        <Toolbar
          variant="dense"
          sx={{ borderBottom: "1px solid #e0e0e0", minHeight: "48px" }}>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontSize: "14px" }}>
            {template.name || "邮件模板"}
          </Typography>

          <Tooltip title="撤销">
            <IconButton
              size="small"
              onClick={handleUndo}
              disabled={currentIndex <= 0}>
              <UndoIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="重做">
            <IconButton
              size="small"
              onClick={handleRedo}
              disabled={redoStack.length === 0}>
              <RedoIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Divider
            orientation="vertical"
            flexItem
            sx={{ mx: 1 }}
          />

          <Tooltip title="粗体">
            <IconButton
              size="small"
              onClick={() => insertFormat("strong")}>
              <BoldIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="斜体">
            <IconButton
              size="small"
              onClick={() => insertFormat("em")}>
              <ItalicIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="下划线">
            <IconButton
              size="small"
              onClick={() => insertFormat("u")}>
              <UnderlineIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Toolbar>
      )}

      {/* 标签页 */}
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="fullWidth"
          sx={{ minHeight: "40px" }}>
          <Tab
            icon={<CodeIcon fontSize="small" />}
            label="代码"
            sx={{ minHeight: "40px", fontSize: "12px" }}
          />
          <Tab
            icon={<PreviewIcon fontSize="small" />}
            label="预览"
            sx={{ minHeight: "40px", fontSize: "12px" }}
          />
        </Tabs>
      </Box>

      {/* 编辑器内容区域 */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* HTML代码编辑器 */}
        <TabPanel
          value={activeTab}
          index={0}>
          <TextField
            inputRef={textareaRef}
            multiline
            fullWidth
            variant="outlined"
            value={htmlContent}
            onChange={handleHtmlChange}
            placeholder="在此输入HTML代码..."
            sx={{
              flex: 1,
              "& .MuiOutlinedInput-root": {
                height: "100%",
                alignItems: "flex-start",
                "& textarea": {
                  height: "100% !important",
                  overflow: "auto !important",
                  fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                  fontSize: "13px",
                  lineHeight: 1.5,
                },
                "& fieldset": {
                  border: "none",
                },
              },
            }}
          />
        </TabPanel>

        {/* 预览区域 */}
        <TabPanel
          value={activeTab}
          index={1}>
          <Box
            ref={previewRef}
            sx={{
              flex: 1,
              p: 2,
              overflow: "auto",
              backgroundColor: "#f9f9f9",
              border: "1px solid #e0e0e0",
              borderRadius: 1,
              "& img": {
                maxWidth: "100%",
                height: "auto",
              },
            }}
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </TabPanel>
      </Box>
    </Box>
  );
};
