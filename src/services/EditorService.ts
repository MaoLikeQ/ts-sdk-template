import type { IUIStore } from "@/store/UIStore";
import type { IDragDropStore } from "@/store/DragDropStore";
import type { EditorMode } from "@/types/store";

/**
 * 编辑器服务
 * 负责管理编辑器UI状态和交互
 */
export class EditorService {
  constructor(
    private uiStore: IUIStore,
    private dragDropStore: IDragDropStore
  ) {}

  // ========== 组件选择相关 ==========

  /**
   * 选择组件
   */
  selectComponent(componentId?: string): void {
    this.uiStore.selectedComponentId = componentId;

    // 选择组件时打开设置面板
    if (componentId) {
      this.uiStore.isSettingPanelOpen = true;
    }
  }

  /**
   * 取消选择组件
   */
  deselectComponent(): void {
    this.uiStore.selectedComponentId = undefined;
    this.uiStore.isSettingPanelOpen = false;
  }

  /**
   * 获取当前选中的组件ID
   */
  getSelectedComponentId(): string | undefined {
    return this.uiStore.selectedComponentId;
  }

  // ========== 编辑器模式相关 ==========

  /**
   * 设置编辑器模式
   */
  setMode(mode: EditorMode): void {
    this.uiStore.mode = mode;

    // 切换到预览模式时，取消选中并关闭设置面板
    if (mode === "preview") {
      this.deselectComponent();
    }
  }

  /**
   * 切换到编辑模式
   */
  switchToEditMode(): void {
    this.uiStore.mode = "edit";
  }

  /**
   * 切换到预览模式
   */
  switchToPreviewMode(): void {
    this.uiStore.mode = "preview";
    this.deselectComponent();
  }

  /**
   * 获取当前模式
   */
  getMode(): EditorMode {
    return this.uiStore.mode;
  }

  /**
   * 检查是否为编辑模式
   */
  isEditMode(): boolean {
    return this.uiStore.mode === "edit";
  }

  /**
   * 检查是否为预览模式
   */
  isPreviewMode(): boolean {
    return this.uiStore.mode === "preview";
  }

  // ========== 设置面板相关 ==========

  /**
   * 打开设置面板
   */
  openSettingPanel(): void {
    this.uiStore.isSettingPanelOpen = true;
  }

  /**
   * 关闭设置面板
   */
  closeSettingPanel(): void {
    this.uiStore.isSettingPanelOpen = false;
  }

  /**
   * 切换设置面板状态
   */
  toggleSettingPanel(): void {
    this.uiStore.isSettingPanelOpen = !this.uiStore.isSettingPanelOpen;
  }

  /**
   * 检查设置面板是否打开
   */
  isSettingPanelOpen(): boolean {
    return this.uiStore.isSettingPanelOpen;
  }

  // ========== 拖拽相关 ==========

  /**
   * 开始拖拽
   */
  startDrag(sourceId?: string): void {
    this.dragDropStore.dragState.isDragging = true;
    this.dragDropStore.dragState.sourceId = sourceId;
  }

  /**
   * 结束拖拽
   */
  endDrag(): void {
    this.dragDropStore.dragState.isDragging = false;
    this.dragDropStore.dragState.sourceId = undefined;
    this.dragDropStore.dragState.targetParentId = undefined;
    this.dragDropStore.dragState.targetIndex = undefined;
  }

  /**
   * 设置拖拽目标
   */
  setDragTarget(parentId?: string, index?: number): void {
    this.dragDropStore.dragState.targetParentId = parentId;
    this.dragDropStore.dragState.targetIndex = index;
  }

  /**
   * 检查是否正在拖拽
   */
  isDragging(): boolean {
    return this.dragDropStore.dragState.isDragging;
  }

  /**
   * 获取拖拽源ID
   */
  getDragSourceId(): string | undefined {
    return this.dragDropStore.dragState.sourceId;
  }

  /**
   * 获取拖拽目标
   */
  getDragTarget(): { parentId?: string; index?: number } {
    return {
      parentId: this.dragDropStore.dragState.targetParentId,
      index: this.dragDropStore.dragState.targetIndex,
    };
  }

  // ========== 其他UI状态 ==========

  /**
   * 切换控制面板状态
   */
  toggleControlPanel(): void {
    this.uiStore.isControlPanelExpanded = !this.uiStore.isControlPanelExpanded;
  }

  /**
   * 重置所有UI状态
   */
  resetUIState(): void {
    this.uiStore.selectedComponentId = undefined;
    this.uiStore.mode = "edit";
    this.uiStore.isSettingPanelOpen = false;
    this.uiStore.isControlPanelExpanded = true;

    this.dragDropStore.dragState.isDragging = false;
    this.dragDropStore.dragState.sourceId = undefined;
    this.dragDropStore.dragState.targetParentId = undefined;
    this.dragDropStore.dragState.targetIndex = undefined;
  }
}
