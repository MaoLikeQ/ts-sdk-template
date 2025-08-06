import React from "react";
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
  dracula,
} from "@react-email/components";
import { EmailComponent } from "./types";

/**
 * 内容组件（对应原 contentComponents）
 */
export const contentComponents: EmailComponent[] = [
  // 📋 基础结构组件
  {
    name: "容器",
    icon: "📦",
    category: "layout",
    reactEmailComponent: "Container",
    component: (
      <Container style={{ maxWidth: "600px", margin: "0 auto", padding: "20px" }}>
        <Text>容器内容区域</Text>
      </Container>
    ),
  },
  {
    name: "区域",
    icon: "📍",
    category: "layout",
    reactEmailComponent: "Section",
    component: (
      <Section
        style={{
          padding: "16px",
          margin: "8px 0",
          backgroundColor: "#f8f9fa",
          borderRadius: "6px",
          borderLeft: "3px solid #007bff",
        }}>
        <Text>区域内容</Text>
      </Section>
    ),
  },
  {
    name: "列布局",
    icon: "🏛️",
    category: "layout",
    reactEmailComponent: "Row + Column",
    component: (
      <Row style={{ margin: "16px 0" }}>
        <Column
          style={{ padding: "16px", backgroundColor: "#f1f3f4", borderRadius: "6px", border: "1px solid #e0e0e0" }}>
          <Text>第一列</Text>
        </Column>
        <Column
          style={{ padding: "16px", backgroundColor: "#f1f3f4", borderRadius: "6px", border: "1px solid #e0e0e0" }}>
          <Text>第二列</Text>
        </Column>
      </Row>
    ),
  },

  // 📝 内容组件
  {
    name: "标题",
    icon: "H",
    category: "content",
    reactEmailComponent: "Heading",
    component: (
      <Heading
        as="h2"
        style={{ color: "#1a1a1a", margin: "20px 0 16px 0", fontSize: "28px", fontWeight: "600", lineHeight: "1.2" }}>
        React Email 标题
      </Heading>
    ),
  },
  {
    name: "文本段落",
    icon: "T",
    category: "content",
    reactEmailComponent: "Text",
    component: (
      <Text
        style={{
          color: "#4a4a4a",
          lineHeight: "1.6",
          margin: "16px 0",
          fontSize: "16px",
          fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
        }}>
        这是使用 React Email Text 组件的示例文本内容，支持响应式设计和跨邮件客户端兼容性。
      </Text>
    ),
  },
  {
    name: "按钮",
    icon: "🔘",
    category: "interactive",
    reactEmailComponent: "Button",
    component: (
      <Button
        href="#"
        style={{
          backgroundColor: "#007bff",
          color: "white",
          padding: "14px 28px",
          textDecoration: "none",
          borderRadius: "6px",
          fontWeight: "500",
          fontSize: "16px",
        }}>
        React Email 按钮
      </Button>
    ),
  },
  {
    name: "链接",
    icon: "🔗",
    category: "interactive",
    reactEmailComponent: "Link",
    component: (
      <Link
        href="#"
        style={{ color: "#007bff", textDecoration: "underline", fontWeight: "500", fontSize: "16px" }}>
        React Email 链接
      </Link>
    ),
  },

  // 🖼️ 媒体组件
  {
    name: "图片",
    icon: "🖼️",
    category: "media",
    reactEmailComponent: "Image",
    component: (
      <Img
        src="https://react.email/static/react-email-logo.png"
        alt="React Email"
        width="300"
        height="200"
        style={{ maxWidth: "100%", height: "auto", borderRadius: "8px", display: "block" }}
      />
    ),
  },

  // 🎨 格式化组件
  {
    name: "分割线",
    icon: "➖",
    category: "formatting",
    reactEmailComponent: "Hr",
    component: <Hr style={{ border: "none", height: "1px", backgroundColor: "#e1e5e9", margin: "24px 0" }} />,
  },
  {
    name: "预览文本",
    icon: "👁️",
    category: "formatting",
    reactEmailComponent: "Preview",
    component: <Preview>这是邮件的预览文本，将在邮件客户端的收件箱中显示</Preview>,
  },

  // 💻 代码组件
  {
    name: "代码块",
    icon: "</>",
    category: "code",
    reactEmailComponent: "CodeBlock",
    component: (
      <CodeBlock
        code={`const greeting = "Hello, React Email!";\nconsole.log(greeting);`}
        language="javascript"
        theme={dracula}
        style={{
          backgroundColor: "#f6f8fa",
          border: "1px solid #e1e4e8",
          borderRadius: "6px",
          padding: "16px",
          margin: "16px 0",
        }}
      />
    ),
  },
  {
    name: "内联代码",
    icon: "`",
    category: "code",
    reactEmailComponent: "CodeInline",
    component: (
      <CodeInline
        style={{
          backgroundColor: "#f3f4f6",
          color: "#e11d48",
          padding: "2px 6px",
          borderRadius: "4px",
          fontFamily: "SFMono-Regular, Consolas, monospace",
          fontSize: "14px",
        }}>
        npm install @react-email/components
      </CodeInline>
    ),
  },

  // 📄 文档组件
  {
    name: "Markdown",
    icon: "📝",
    category: "content",
    reactEmailComponent: "Markdown",
    component: (
      <Markdown
        markdownCustomStyles={{
          h3: { color: "#1a1a1a", margin: "0 0 12px 0" },
          p: { color: "#4a4a4a", margin: "0 0 12px 0" },
          ul: { color: "#4a4a4a", margin: "0", paddingLeft: "20px" },
        }}>
        {`### Markdown 支持\n\n支持 **粗体** 和 *斜体* 文本\n\n- 列表项目 1\n- 列表项目 2`}
      </Markdown>
    ),
  },

  // 🎁 特殊组件
  {
    name: "字体配置",
    icon: "🔤",
    category: "styling",
    reactEmailComponent: "Font",
    component: (
      <Container>
        <Font
          fontFamily="Inter"
          fallbackFontFamily="Arial"
        />
        <Text
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            padding: "16px",
            backgroundColor: "#f8f9fa",
            borderRadius: "6px",
            border: "1px solid #e9ecef",
          }}>
          使用自定义字体的文本内容示例
        </Text>
      </Container>
    ),
  },
];
