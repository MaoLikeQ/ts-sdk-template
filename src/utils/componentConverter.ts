import React from "react";
import { v4 as uuidv4 } from "uuid";
import { EmailComponent } from "@/components/ControlPanel/types";
import { ComponentInstance } from "@/types/drag-drop";

/**
 * 将 EmailComponent 转换为 ComponentInstance
 */
export function convertEmailComponentToInstance(
  emailComponent: EmailComponent,
  parentId?: string,
  index?: number
): ComponentInstance {
  const id = uuidv4();

  // 解析 reactEmailComponent 字段确定组件类型
  const componentType = parseComponentType(emailComponent.reactEmailComponent);

  // 从 React 元素中提取 props
  const props = extractPropsFromReactElement(emailComponent.component);

  // 判断是否为容器组件
  const isContainer = isContainerComponent(componentType);

  return {
    id,
    name: emailComponent.name,
    componentType,
    props,
    children: isContainer ? [] : undefined,
    isContainer,
    parentId,
    index,
  };
}

/**
 * 解析组件类型
 */
function parseComponentType(reactEmailComponent: string): string {
  // 处理复合组件类型，如 "Row + Column"、"Head + Font"
  const mainComponent = reactEmailComponent.split(" ")[0];
  return mainComponent;
}

/**
 * 从 React 元素中提取 props
 */
function extractPropsFromReactElement(element: React.ReactElement): Record<string, any> {
  const { props } = element;
  const extractedProps: Record<string, any> = {};

  // 提取基本 props，排除 children
  Object.keys(props).forEach((key) => {
    if (key !== "children") {
      extractedProps[key] = props[key];
    }
  });

  // 如果有 children，将其转换为字符串内容
  if (props.children) {
    if (typeof props.children === "string") {
      extractedProps.children = props.children;
    } else if (React.isValidElement(props.children)) {
      // 如果 children 是 React 元素，提取其文本内容
      extractedProps.children = extractTextFromReactElement(props.children);
    } else {
      extractedProps.children = String(props.children);
    }
  }

  return extractedProps;
}

/**
 * 从 React 元素中提取文本内容
 */
function extractTextFromReactElement(element: React.ReactElement): string {
  if (typeof element.props.children === "string") {
    return element.props.children;
  }

  // 递归处理嵌套元素
  if (React.isValidElement(element.props.children)) {
    return extractTextFromReactElement(element.props.children);
  }

  // 如果是数组，合并所有文本
  if (Array.isArray(element.props.children)) {
    return element.props.children
      .map((child) => {
        if (typeof child === "string") return child;
        if (React.isValidElement(child)) return extractTextFromReactElement(child);
        return String(child);
      })
      .join("");
  }

  return String(element.props.children || "");
}

/**
 * 判断是否为容器组件
 */
function isContainerComponent(componentType: string): boolean {
  const containerComponents = ["Container", "Section", "Row", "Column"];

  return containerComponents.includes(componentType);
}

/**
 * 创建默认组件实例
 */
export function createDefaultComponents(): ComponentInstance[] {
  return [
    {
      id: uuidv4(),
      name: "Container",
      componentType: "Container",
      props: {
        style: {
          maxWidth: "600px",
          margin: "0 auto",
          padding: "20px",
          backgroundColor: "#ffffff",
        },
      },
      isContainer: true,
      children: [
        {
          id: uuidv4(),
          name: "Heading",
          componentType: "Heading",
          props: {
            children: "欢迎使用邮件编辑器",
            as: "h1",
            style: {
              color: "#333333",
              fontSize: "24px",
              margin: "0 0 20px 0",
            },
          },
          isContainer: false,
        },
        {
          id: uuidv4(),
          name: "Text",
          componentType: "Text",
          props: {
            children: "开始拖拽组件来编辑您的邮件内容。",
            style: {
              color: "#666666",
              fontSize: "16px",
              lineHeight: "1.5",
            },
          },
          isContainer: false,
        },
      ],
    },
  ];
}
