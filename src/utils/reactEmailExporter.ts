import { render } from "@react-email/render";
import { ComponentInstance } from "@/types/drag-drop";
import {
  Container,
  Section,
  Row,
  Column,
  Heading,
  Text,
  Button,
  Link,
  Img,
  Hr,
  Preview,
  CodeBlock,
  CodeInline,
  Markdown,
  Font,
  Html,
  Head,
  Body,
} from "@react-email/components";
import React from "react";

/**
 * 导出配置
 */
export interface ReactEmailExportConfig {
  /** 邮件标题 */
  title?: string;
  /** 预览文本 */
  previewText?: string;
  /** 是否美化HTML输出 */
  pretty?: boolean;
}

/**
 * 导出结果
 */
export interface ExportResult {
  /** 邮件兼容的HTML */
  html: string;
  /** 编辑器JSON数据 */
  json: string;
  /** 组件实例数据 */
  components: ComponentInstance[];
}

/**
 * 将组件实例转换为 react-email 组件
 */
function createReactEmailComponent(instance: ComponentInstance): React.ReactElement {
  const { componentType, props, children } = instance;

  // 递归处理子组件
  const childElements = children?.map((child) => createReactEmailComponent(child)) || [];

  // 合并 props，确保 children 正确传递
  const elementProps = {
    ...props,
    key: instance.id,
  };

  // 如果有子组件，使用子组件；否则使用 props.children
  const content = childElements.length > 0 ? childElements : props.children;

  // 根据组件类型创建对应的 react-email 组件
  switch (componentType) {
    case "Container":
      return React.createElement(Container, elementProps, content);
    case "Section":
      return React.createElement(Section, elementProps, content);
    case "Row":
      return React.createElement(Row, elementProps, content);
    case "Column":
      return React.createElement(Column, elementProps, content);
    case "Heading":
      return React.createElement(Heading, elementProps, content);
    case "Text":
      return React.createElement(Text, elementProps, content);
    case "Button":
      return React.createElement(Button, elementProps, content);
    case "Link":
      return React.createElement(Link, elementProps, content);
    case "Img":
      return React.createElement(Img, elementProps);
    case "Hr":
      return React.createElement(Hr, elementProps);
    case "Preview":
      return React.createElement(Preview, elementProps, content);
    case "CodeBlock":
      return React.createElement(CodeBlock, elementProps);
    case "CodeInline":
      return React.createElement(CodeInline, elementProps, content);
    case "Markdown":
      return React.createElement(Markdown, elementProps, content);
    case "Font":
      return React.createElement(Font, elementProps);
    default:
      console.warn(`未知组件类型: ${componentType}`);
      return React.createElement(Text, elementProps, `未知组件: ${componentType}`);
  }
}

/**
 * 创建完整的邮件组件
 */
function createEmailTemplate(components: ComponentInstance[], config: ReactEmailExportConfig): React.ReactElement {
  // 转换所有组件实例为 react-email 组件
  const emailContent = components.map((component) => createReactEmailComponent(component));

  return React.createElement(
    Html,
    {},
    React.createElement(Head, {}, config.title && React.createElement("title", {}, config.title)),
    React.createElement(
      Body,
      {
        style: {
          backgroundColor: "#f6f9fc",
          fontFamily: '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Ubuntu,sans-serif',
        },
      },
      config.previewText && React.createElement(Preview, {}, config.previewText),
      ...emailContent
    )
  );
}

/**
 * 导出邮件数据
 */
export async function exportReactEmail(
  components: ComponentInstance[],
  config: ReactEmailExportConfig = {}
): Promise<ExportResult> {
  try {
    // 创建完整的邮件模板
    const emailTemplate = createEmailTemplate(components, config);

    // 使用 react-email 的 render 函数导出 HTML
    const html = render(emailTemplate, {
      pretty: config.pretty !== false, // 默认美化输出
    });

    // 创建 JSON 数据
    const jsonData = {
      components,
      metadata: {
        version: "1.0.0",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        editorType: "react-email-editor",
        reactEmailVersion: "1.0.0",
      },
    };

    return {
      html,
      json: JSON.stringify(jsonData, null, 2),
      components,
    };
  } catch (error) {
    console.error("导出 react-email 时发生错误:", error);
    throw new Error(`导出失败: ${error.message}`);
  }
}

/**
 * 预览邮件（仅返回HTML，用于预览窗口）
 */
export function previewReactEmail(components: ComponentInstance[], config: ReactEmailExportConfig = {}): string {
  try {
    const emailTemplate = createEmailTemplate(components, config);
    return render(emailTemplate, { pretty: true });
  } catch (error) {
    console.error("预览邮件时发生错误:", error);
    return `<p>预览失败: ${error.message}</p>`;
  }
}
