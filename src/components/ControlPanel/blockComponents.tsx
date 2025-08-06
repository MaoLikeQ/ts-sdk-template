import React from "react";
import { Container, Section, Row, Column, Heading, Text, Link } from "@react-email/components";
import { EmailComponent } from "./types";

/**
 * 布局组件（对应原 blockComponents）
 */
export const blockComponents: EmailComponent[] = [
  // 📐 邮件结构组件
  {
    name: "邮件头部",
    icon: "📋",
    category: "structure",
    reactEmailComponent: "Head + Font",
    component: (
      <Section
        style={{ padding: "20px", backgroundColor: "#f8f9fa", borderBottom: "2px solid #e9ecef", textAlign: "center" }}>
        <Heading
          as="h1"
          style={{ margin: "0", color: "#343a40", fontSize: "24px", fontWeight: "700" }}>
          邮件标题
        </Heading>
        <Text style={{ margin: "8px 0 0 0", color: "#6c757d", fontSize: "14px" }}>邮件副标题或描述</Text>
      </Section>
    ),
  },
  {
    name: "邮件主体",
    icon: "📄",
    category: "structure",
    reactEmailComponent: "Container + Section",
    component: (
      <Container
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "32px",
          backgroundColor: "#ffffff",
          fontFamily: "-apple-system, BlinkMacSystemFont, sans-serif",
        }}>
        <Section style={{ padding: "24px 0", borderBottom: "1px solid #e9ecef" }}>
          <Heading
            as="h2"
            style={{ margin: "0 0 16px 0", color: "#212529", fontSize: "20px" }}>
            邮件主要内容
          </Heading>
          <Text style={{ margin: "0", color: "#495057", lineHeight: "1.6" }}>在此区域添加您的主要邮件内容...</Text>
        </Section>
      </Container>
    ),
  },
  {
    name: "邮件页脚",
    icon: "📎",
    category: "structure",
    reactEmailComponent: "Section + Text + Link",
    component: (
      <Section
        style={{
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderTop: "1px solid #e9ecef",
          textAlign: "center",
          color: "#6c757d",
          fontSize: "12px",
          lineHeight: "1.5",
        }}>
        <Text style={{ margin: "0 0 8px 0" }}>© 2024 公司名称. 保留所有权利.</Text>
        <Text style={{ margin: "0" }}>
          <Link
            href="#"
            style={{ color: "#007bff", textDecoration: "none" }}>
            取消订阅
          </Link>
          {" | "}
          <Link
            href="#"
            style={{ color: "#007bff", textDecoration: "none" }}>
            隐私政策
          </Link>
        </Text>
      </Section>
    ),
  },

  // 🏗️ 布局模板
  {
    name: "空行",
    icon: "📏",
    category: "layout",
    reactEmailComponent: "Row",
    component: (
      <Row style={{ margin: "20px 0", minHeight: "60px", border: "2px dashed #dee2e6", borderRadius: "4px" }}>
        <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.875rem", textAlign: "center", padding: "20px" }}>
          拖拽组件到此行或添加列
        </Text>
      </Row>
    ),
  },
  {
    name: "双列布局 (50% | 50%)",
    icon: "⚖️",
    category: "layout",
    reactEmailComponent: "Row + Column",
    component: (
      <Row style={{ margin: "20px 0" }}>
        <Column style={{ width: "50%", padding: "10px", backgroundColor: "#f8f9fa", border: "1px dashed #007bff" }}>
          <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.875rem", textAlign: "center" }}>50% 列</Text>
        </Column>
        <Column style={{ width: "50%", padding: "10px", backgroundColor: "#f8f9fa", border: "1px dashed #007bff" }}>
          <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.875rem", textAlign: "center" }}>50% 列</Text>
        </Column>
      </Row>
    ),
  },
  {
    name: "双列布局 (67% | 33%)",
    icon: "📊",
    category: "layout",
    reactEmailComponent: "Row + Column",
    component: (
      <Row style={{ margin: "20px 0" }}>
        <Column style={{ width: "67%", padding: "10px", backgroundColor: "#f8f9fa", border: "1px dashed #007bff" }}>
          <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.875rem", textAlign: "center" }}>67% 列</Text>
        </Column>
        <Column style={{ width: "33%", padding: "10px", backgroundColor: "#f8f9fa", border: "1px dashed #007bff" }}>
          <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.875rem", textAlign: "center" }}>33% 列</Text>
        </Column>
      </Row>
    ),
  },
  {
    name: "三列布局 (33% × 3)",
    icon: "☰",
    category: "layout",
    reactEmailComponent: "Row + Column",
    component: (
      <Row style={{ margin: "20px 0" }}>
        <Column style={{ width: "33.33%", padding: "10px", backgroundColor: "#f8f9fa", border: "1px dashed #007bff" }}>
          <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.875rem", textAlign: "center" }}>33% 列</Text>
        </Column>
        <Column style={{ width: "33.33%", padding: "10px", backgroundColor: "#f8f9fa", border: "1px dashed #007bff" }}>
          <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.875rem", textAlign: "center" }}>33% 列</Text>
        </Column>
        <Column style={{ width: "33.33%", padding: "10px", backgroundColor: "#f8f9fa", border: "1px dashed #007bff" }}>
          <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.875rem", textAlign: "center" }}>33% 列</Text>
        </Column>
      </Row>
    ),
  },
  {
    name: "四列布局 (25% × 4)",
    icon: "🏛️",
    category: "layout",
    reactEmailComponent: "Row + Column",
    component: (
      <Row style={{ margin: "20px 0" }}>
        <Column style={{ width: "25%", padding: "8px", backgroundColor: "#f8f9fa", border: "1px dashed #007bff" }}>
          <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.75rem", textAlign: "center" }}>25%</Text>
        </Column>
        <Column style={{ width: "25%", padding: "8px", backgroundColor: "#f8f9fa", border: "1px dashed #007bff" }}>
          <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.75rem", textAlign: "center" }}>25%</Text>
        </Column>
        <Column style={{ width: "25%", padding: "8px", backgroundColor: "#f8f9fa", border: "1px dashed #007bff" }}>
          <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.75rem", textAlign: "center" }}>25%</Text>
        </Column>
        <Column style={{ width: "25%", padding: "8px", backgroundColor: "#f8f9fa", border: "1px dashed #007bff" }}>
          <Text style={{ margin: "0", color: "#6c757d", fontSize: "0.75rem", textAlign: "center" }}>25%</Text>
        </Column>
      </Row>
    ),
  },

  // 🎨 内容块模板
  {
    name: "引用块",
    icon: "❝",
    category: "content",
    reactEmailComponent: "Section + Text",
    component: (
      <Section
        style={{
          margin: "24px 0",
          padding: "20px",
          backgroundColor: "#f8f9fa",
          borderLeft: "4px solid #007bff",
          borderRadius: "0 6px 6px 0",
        }}>
        <Text style={{ margin: "0", color: "#495057", fontStyle: "italic", fontSize: "16px", lineHeight: "1.6" }}>
          "这是一个引用文本示例，可以用来突出重要的客户反馈或关键信息。"
        </Text>
        <Text style={{ display: "block", marginTop: "12px", color: "#6c757d", fontSize: "14px", fontStyle: "normal" }}>
          — 客户姓名
        </Text>
      </Section>
    ),
  },
  {
    name: "通知条",
    icon: "⚠️",
    category: "content",
    reactEmailComponent: "Section + Text",
    component: (
      <Section
        style={{
          margin: "16px 0",
          padding: "16px",
          backgroundColor: "#fff3cd",
          border: "1px solid #ffeaa7",
          borderRadius: "6px",
          borderLeft: "4px solid #f39c12",
        }}>
        <Row>
          <Column style={{ width: "40px" }}>
            <Text style={{ fontSize: "20px" }}>⚠️</Text>
          </Column>
          <Column>
            <Heading
              as="h4"
              style={{ margin: "0 0 8px 0", color: "#856404", fontSize: "16px" }}>
              重要提醒
            </Heading>
            <Text style={{ margin: "0", color: "#856404", fontSize: "14px", lineHeight: "1.5" }}>
              这是一个重要的通知信息，请注意查看相关内容。
            </Text>
          </Column>
        </Row>
      </Section>
    ),
  },

  // 🎯 从容器移动过来的组件
  {
    name: "响应式容器",
    icon: "📱",
    category: "container",
    reactEmailComponent: "Html + Head + Container",
    component: (
      <Container
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "0",
          backgroundColor: "#ffffff",
          fontFamily: "-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif",
        }}>
        <Section style={{ padding: "20px" }}>
          <Heading
            as="h2"
            style={{ margin: "0 0 16px 0", color: "#333333", fontSize: "24px", fontWeight: "600" }}>
            响应式邮件容器
          </Heading>
          <Text style={{ margin: "0", color: "#666666", lineHeight: "1.6", fontSize: "16px" }}>
            这是一个响应式邮件容器，在不同设备上都能完美显示。
          </Text>
        </Section>
      </Container>
    ),
  },
  {
    name: "卡片容器",
    icon: "🃏",
    category: "container",
    reactEmailComponent: "Container + Section",
    component: (
      <Container
        style={{
          backgroundColor: "#ffffff",
          border: "1px solid #e1e5e9",
          borderRadius: "12px",
          padding: "24px",
          margin: "16px 0",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
        }}>
        <Section style={{ textAlign: "center", marginBottom: "20px" }}>
          <Text
            style={{
              width: "48px",
              height: "48px",
              backgroundColor: "#007bff",
              borderRadius: "50%",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "16px",
              fontSize: "20px",
              color: "white",
            }}>
            📋
          </Text>
          <Heading
            as="h3"
            style={{ margin: "0 0 8px 0", color: "#333333", fontSize: "20px", fontWeight: "600" }}>
            卡片标题
          </Heading>
          <Text style={{ margin: "0", color: "#666666", lineHeight: "1.5", fontSize: "14px" }}>卡片描述内容区域</Text>
        </Section>
      </Container>
    ),
  },
  {
    name: "CTA容器",
    icon: "🎯",
    category: "cta",
    reactEmailComponent: "Container + Button + Text",
    component: (
      <Container
        style={{
          backgroundColor: "#f7fafc",
          border: "2px dashed #4299e1",
          borderRadius: "12px",
          padding: "32px",
          margin: "24px 0",
          textAlign: "center",
        }}>
        <Section style={{ marginBottom: "20px" }}>
          <Text style={{ fontSize: "48px" }}>🎯</Text>
        </Section>
        <Heading
          as="h3"
          style={{ margin: "0 0 12px 0", color: "#2d3748", fontSize: "24px", fontWeight: "700" }}>
          采取行动
        </Heading>
        <Text style={{ margin: "0 0 24px 0", color: "#4a5568", lineHeight: "1.6", fontSize: "16px" }}>
          现在就开始您的旅程，不要错过这个机会！
        </Text>
        <Link
          href="#"
          style={{
            backgroundColor: "#4299e1",
            color: "white",
            padding: "16px 32px",
            textDecoration: "none",
            borderRadius: "8px",
            fontWeight: "600",
            fontSize: "16px",
            boxShadow: "0 4px 12px rgba(66, 153, 225, 0.3)",
            display: "inline-block",
          }}>
          立即开始
        </Link>
      </Container>
    ),
  },
];
