import { proxy } from "valtio";
import type { EditorMode } from "@/types/store";
import { EDITOR_MODE } from "@/utils/Constants";

/**
 * UI Store接口
 * 负责管理编辑器UI状态：选中状态、编辑模式、面板状态等
 */
export interface IUIStore {
  /** 当前选中的组件ID */
  selectedComponentId?: string;

  /** 当前鼠标悬浮的组件ID */
  hoverComponentId?: string;

  /** 编辑器模式 */
  mode: EditorMode;

  /** 设置面板是否打开 */
  isSettingPanelOpen: boolean;

  /** 左侧控制面板是否展开 */
  isControlPanelExpanded: boolean;
}

/**
 * UI Store实例（全局单例）
 */
const UIStore: IUIStore = proxy({
  selectedComponentId: undefined,
  hoverComponentId: undefined,
  mode: EDITOR_MODE.EDIT as EditorMode,
  isSettingPanelOpen: false,
  isControlPanelExpanded: true,
});

export default UIStore;
