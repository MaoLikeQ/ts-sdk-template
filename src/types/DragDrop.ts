import { EmailComponent } from "@/components/ControlPanel/types";

/**
 * 拖拽项目类型常量
 */
export const DragItemType = {
  EMAIL_COMPONENT: "EMAIL_COMPONENT",
  COMPONENT_INSTANCE: "COMPONENT_INSTANCE",
} as const;

export type DragItemType = (typeof DragItemType)[keyof typeof DragItemType];

/**
 * 被拖拽的邮件组件
 */
export interface DraggedEmailComponent {
  type: "EMAIL_COMPONENT";
  component: EmailComponent;
  id: string;
}

/**
 * 被拖拽的组件实例
 */
export interface DraggedComponentInstance {
  type: "COMPONENT_INSTANCE";
  instance: ComponentInstance;
  sourceIndex: number;
  sourceContainerId?: string;
}

/**
 * 组件实例定义
 */
export interface ComponentInstance {
  /** 唯一ID */
  id: string;
  /** 组件类型名称 */
  name: string;
  /** 组件类型 */
  componentType: string;
  /** 组件属性 */
  props: Record<string, any>;
  /** 组件样式 */
  style?: React.CSSProperties;
  /** 子组件（用于布局组件） */
  children?: ComponentInstance[];
  /** 是否为布局容器 */
  isContainer?: boolean;
  /** 父容器ID */
  parentId?: string;
  /** 在父容器中的位置 */
  index?: number;
}

/**
 * 拖放结果
 */
export interface DropResult {
  /** 目标容器ID */
  targetContainerId?: string;
  /** 目标位置索引 */
  targetIndex: number;
  /** 是否为复制操作 */
  isCopy?: boolean;
}

/**
 * 画布状态
 */
export interface CanvasState {
  /** 根组件列表 */
  components: ComponentInstance[];
  /** 当前选中的组件ID */
  selectedComponentId?: string;
  /** 编辑历史 */
  history: ComponentInstance[][];
  /** 当前历史位置 */
  historyIndex: number;
}
