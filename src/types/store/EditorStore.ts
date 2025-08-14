import { ComponentType } from "@/types/custom/Content";
/**
 * 组件数据接口
 */
export interface ComponentData {
  /** 组件唯一ID */
  id: string;
  /** 组件类型 */
  type: ComponentType;
  /** 组件属性数据 */
  data: Record<string, any>;
  /** 父组件ID */
  parentId?: string;
  /** 子组件ID列表 */
  children: string[];
  /** 在父组件中的位置索引 */
  index: number;
}
/**
 * 模板元数据接口
 */
export interface TemplateMetadata {
  /** 模板ID */
  id: string;
  /** 创建时间 */
  createdAt: string;
  /** 更新时间 */
  updatedAt: string;
  /** 版本号 */
  version: string;
}
/**
 * 编辑器状态接口
 */
export interface EditorState {
  /** 当前选中的组件ID */
  selectedComponentId?: string;
  /** 拖拽状态 */
  dragState: {
    isDragging: boolean;
    sourceId?: string;
    targetParentId?: string;
    targetIndex?: number;
  };
  /** 编辑模式 */
  mode: "edit" | "preview";
  /** 设置面板是否打开 */
  isSettingPanelOpen: boolean;
}
/**
 * 历史记录快照接口
 */
export interface HistorySnapshot {
  components: Record<string, ComponentData>;
  rootComponentIds: string[];
}
