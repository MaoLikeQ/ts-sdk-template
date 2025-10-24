import { UIStore } from '@/store/UIStore';
import { DragDropStore } from '@/store/DragDropStore';
import { EditorMode } from '@/types/store';

/**
 * 编辑器服务
 * 负责管理编辑器UI状态和交互
 */
export class EditorService {
  constructor(
    private uiStore: UIStore,
    private dragDropStore: DragDropStore
  ) {}

  // ========== 组件选择相关 ==========

  /**
   * 选择组件
   */
  selectComponent(componentId?: string): void {
    this.uiStore.selectComponent(componentId);
    
    // 选择组件时打开设置面板
    if (componentId) {
      this.uiStore.openSettingPanel();
    }
  }

  /**
   * 取消选择组件
   */
  deselectComponent(): void {
    this.uiStore.deselectComponent();
    this.uiStore.closeSettingPanel();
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
    this.uiStore.setMode(mode);
    
    // 切换到预览模式时，取消选中并关闭设置面板
    if (mode === 'preview') {
      this.deselectComponent();
    }
  }

  /**
   * 切换到编辑模式
   */
  switchToEditMode(): void {
    this.uiStore.switchToEditMode();
  }

  /**
   * 切换到预览模式
   */
  switchToPreviewMode(): void {
    this.uiStore.switchToPreviewMode();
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
    return this.uiStore.isEditMode();
  }

  /**
   * 检查是否为预览模式
   */
  isPreviewMode(): boolean {
    return this.uiStore.isPreviewMode();
  }

  // ========== 设置面板相关 ==========

  /**
   * 打开设置面板
   */
  openSettingPanel(): void {
    this.uiStore.openSettingPanel();
  }

  /**
   * 关闭设置面板
   */
  closeSettingPanel(): void {
    this.uiStore.closeSettingPanel();
  }

  /**
   * 切换设置面板状态
   */
  toggleSettingPanel(): void {
    this.uiStore.toggleSettingPanel();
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
    this.dragDropStore.startDrag(sourceId);
  }

  /**
   * 结束拖拽
   */
  endDrag(): void {
    this.dragDropStore.endDrag();
  }

  /**
   * 设置拖拽目标
   */
  setDragTarget(parentId?: string, index?: number): void {
    this.dragDropStore.setTarget(parentId, index);
  }

  /**
   * 检查是否正在拖拽
   */
  isDragging(): boolean {
    return this.dragDropStore.isDragging();
  }

  /**
   * 获取拖拽源ID
   */
  getDragSourceId(): string | undefined {
    return this.dragDropStore.getSourceId();
  }

  /**
   * 获取拖拽目标
   */
  getDragTarget(): { parentId?: string; index?: number } {
    return this.dragDropStore.getTarget();
  }

  // ========== 其他UI状态 ==========

  /**
   * 切换控制面板状态
   */
  toggleControlPanel(): void {
    this.uiStore.toggleControlPanel();
  }

  /**
   * 重置所有UI状态
   */
  resetUIState(): void {
    this.uiStore.reset();
    this.dragDropStore.reset();
  }
}

