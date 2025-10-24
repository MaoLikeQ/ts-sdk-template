import { proxy } from 'valtio';
import { EditorMode } from '@/types/store';
import { EDITOR_MODE } from '@/utils/constants';

/**
 * UI Store
 * 负责管理编辑器UI状态：选中状态、编辑模式、面板状态等
 */
export class UIStore {
  /** 当前选中的组件ID */
  selectedComponentId?: string;

  /** 编辑器模式 */
  mode: EditorMode;

  /** 设置面板是否打开 */
  isSettingPanelOpen: boolean;

  /** 左侧控制面板是否展开 */
  isControlPanelExpanded: boolean;

  constructor() {
    this.selectedComponentId = undefined;
    this.mode = EDITOR_MODE.EDIT as EditorMode;
    this.isSettingPanelOpen = false;
    this.isControlPanelExpanded = true;
  }

  /**
   * 选择组件
   */
  selectComponent(componentId?: string): void {
    this.selectedComponentId = componentId;
  }

  /**
   * 取消选择
   */
  deselectComponent(): void {
    this.selectedComponentId = undefined;
  }

  /**
   * 切换编辑模式
   */
  setMode(mode: EditorMode): void {
    this.mode = mode;
  }

  /**
   * 切换到编辑模式
   */
  switchToEditMode(): void {
    this.mode = EDITOR_MODE.EDIT as EditorMode;
  }

  /**
   * 切换到预览模式
   */
  switchToPreviewMode(): void {
    this.mode = EDITOR_MODE.PREVIEW as EditorMode;
  }

  /**
   * 打开设置面板
   */
  openSettingPanel(): void {
    this.isSettingPanelOpen = true;
  }

  /**
   * 关闭设置面板
   */
  closeSettingPanel(): void {
    this.isSettingPanelOpen = false;
  }

  /**
   * 切换设置面板状态
   */
  toggleSettingPanel(): void {
    this.isSettingPanelOpen = !this.isSettingPanelOpen;
  }

  /**
   * 切换控制面板状态
   */
  toggleControlPanel(): void {
    this.isControlPanelExpanded = !this.isControlPanelExpanded;
  }

  /**
   * 检查是否为编辑模式
   */
  isEditMode(): boolean {
    return this.mode === EDITOR_MODE.EDIT;
  }

  /**
   * 检查是否为预览模式
   */
  isPreviewMode(): boolean {
    return this.mode === EDITOR_MODE.PREVIEW;
  }

  /**
   * 重置UI状态
   */
  reset(): void {
    this.selectedComponentId = undefined;
    this.mode = EDITOR_MODE.EDIT as EditorMode;
    this.isSettingPanelOpen = false;
    this.isControlPanelExpanded = true;
  }
}

/**
 * 创建响应式UIStore实例
 */
export function createUIStore(): UIStore {
  return proxy(new UIStore()) as UIStore;
}

