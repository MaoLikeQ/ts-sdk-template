import { ComponentInstance } from "@/types/drag-drop";
import { v4 as uuidv4 } from "uuid";

/**
 * 加载配置
 */
export interface LoadConfig {
  /** 是否严格验证数据 */
  strict?: boolean;
  /** 是否自动修复数据 */
  autoFix?: boolean;
  /** 默认组件属性 */
  defaultProps?: Record<string, any>;
}

/**
 * 加载结果
 */
export interface LoadResult {
  /** 组件实例数组 */
  components: ComponentInstance[];
  /** 元数据 */
  metadata?: any;
  /** 警告信息 */
  warnings: string[];
  /** 是否成功 */
  success: boolean;
}

/**
 * 有效的 react-email 组件类型
 */
const VALID_COMPONENT_TYPES = [
  "Container",
  "Section",
  "Row",
  "Column",
  "Heading",
  "Text",
  "Button",
  "Link",
  "Img",
  "Hr",
  "Preview",
  "CodeBlock",
  "CodeInline",
  "Markdown",
  "Font",
];

/**
 * 容器组件类型
 */
const CONTAINER_COMPONENTS = ["Container", "Section", "Row", "Column"];

/**
 * 从 JSON 数据加载组件
 */
export function loadFromJSON(jsonData: string | object, config: LoadConfig = {}): LoadResult {
  const warnings: string[] = [];

  try {
    // 解析 JSON 数据
    let data: any;
    if (typeof jsonData === "string") {
      data = JSON.parse(jsonData);
    } else {
      data = jsonData;
    }

    // 提取组件数据
    let components: any[];
    if (data.components) {
      components = data.components;
    } else if (Array.isArray(data)) {
      components = data;
    } else {
      throw new Error("无效的数据格式：未找到组件数组");
    }

    // 验证和修复组件数据
    const validatedComponents = validateAndFixComponents(components, config, warnings);

    return {
      components: validatedComponents,
      metadata: data.metadata,
      warnings,
      success: true,
    };
  } catch (error) {
    console.error("加载 JSON 数据时发生错误:", error);

    return {
      components: [],
      warnings: [...warnings, `加载失败: ${error.message}`],
      success: false,
    };
  }
}

/**
 * 验证和修复组件数组
 */
function validateAndFixComponents(components: any[], config: LoadConfig, warnings: string[]): ComponentInstance[] {
  const validComponents: ComponentInstance[] = [];

  components.forEach((component, index) => {
    try {
      const fixedComponent = validateAndFixComponent(component, config, warnings);
      if (fixedComponent) {
        validComponents.push(fixedComponent);
      }
    } catch (error) {
      const message = `组件 ${index} 验证失败: ${error.message}`;

      if (config.strict) {
        throw new Error(message);
      } else {
        warnings.push(message);
        console.warn(message);
      }
    }
  });

  return validComponents;
}

/**
 * 验证和修复单个组件
 */
function validateAndFixComponent(component: any, config: LoadConfig, warnings: string[]): ComponentInstance | null {
  if (!component || typeof component !== "object") {
    throw new Error("组件数据无效");
  }

  const fixed: ComponentInstance = { ...component };

  // 确保有 ID
  if (!fixed.id) {
    fixed.id = uuidv4();
    warnings.push(`为组件生成了新的 ID: ${fixed.id}`);
  }

  // 验证组件类型
  if (!fixed.componentType || !VALID_COMPONENT_TYPES.includes(fixed.componentType)) {
    if (config.autoFix !== false) {
      fixed.componentType = "Text";
      warnings.push(`组件 ${fixed.id} 的类型无效，已设置为 Text`);
    } else {
      throw new Error(`无效的组件类型: ${fixed.componentType}`);
    }
  }

  // 确保有 name
  if (!fixed.name) {
    fixed.name = fixed.componentType;
  }

  // 确保有 props 对象
  if (!fixed.props || typeof fixed.props !== "object") {
    fixed.props = { ...config.defaultProps };
    warnings.push(`组件 ${fixed.id} 的 props 已重置`);
  }

  // 处理容器组件
  if (CONTAINER_COMPONENTS.includes(fixed.componentType)) {
    fixed.isContainer = true;

    // 递归验证子组件
    if (fixed.children && Array.isArray(fixed.children)) {
      fixed.children = validateAndFixComponents(fixed.children, config, warnings);

      // 更新子组件的 parentId
      fixed.children.forEach((child, index) => {
        child.parentId = fixed.id;
        child.index = index;
      });
    } else {
      fixed.children = [];
    }
  } else {
    fixed.isContainer = false;
    fixed.children = undefined;
  }

  return fixed;
}

/**
 * 从现有模板数据加载（兼容旧格式）
 */
export function loadFromTemplate(templateContent: string, config: LoadConfig = {}): LoadResult {
  const warnings: string[] = [];

  try {
    // 尝试解析为 JSON
    try {
      const jsonData = JSON.parse(templateContent);
      return loadFromJSON(jsonData, config);
    } catch (e) {
      // 如果不是 JSON，可能是 HTML 内容
      warnings.push("模板内容不是 JSON 格式，创建默认组件");
    }

    // 创建包含原HTML内容的默认组件
    const components: ComponentInstance[] = [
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
            name: "Text",
            componentType: "Text",
            props: {
              children: templateContent || "默认文本内容",
              style: {
                color: "#333333",
                fontSize: "16px",
                lineHeight: "1.5",
              },
            },
            isContainer: false,
          },
        ],
      },
    ];

    return {
      components,
      warnings,
      success: true,
    };
  } catch (error) {
    return {
      components: [],
      warnings: [...warnings, `解析模板失败: ${error.message}`],
      success: false,
    };
  }
}
