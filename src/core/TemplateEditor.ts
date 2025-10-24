import { v4 } from "uuid";
import editorStore from "@/store/EditorStore";
import { ComponentData, EditorState, HistorySnapshot } from "@/types/store/EditorStore";
import { ComponentType } from "@/types/custom/Content";

export class TemplateEditor {
  /**
   * 创建组件
   */
  public static createComponent(type: ComponentType, data: Record<string, any> = {}): ComponentData {
    const component: ComponentData = {
      id: v4(),
      type,
      data: { ...data },
      children: [],
      index: 0,
    };
    return component;
  }
  /**
   * 添加组件到指定位置
   */
  public static addComponent(component: ComponentData, parentId?: string, index?: number): void {
    // 保存历史状态
    TemplateEditor.saveToHistory();
    // 设置组件的父子关系
    if (parentId) {
      component.parentId = parentId;
      const parent = editorStore.components[parentId];
      if (parent) {
        const insertIndex = index !== undefined ? index : parent.children.length;
        parent.children.splice(insertIndex, 0, component.id);
        component.index = insertIndex;
        // 更新后续兄弟组件的索引
        TemplateEditor.updateChildrenIndices(parentId);
      }
    } else {
      // 添加到根级
      delete component.parentId;
      const insertIndex = index !== undefined ? index : editorStore.rootComponentIds.length;
      editorStore.rootComponentIds.splice(insertIndex, 0, component.id);
      component.index = insertIndex;

      // 更新后续根级组件的索引
      TemplateEditor.updateRootIndices();
    }
    // 存储组件
    editorStore.components[component.id] = component;
    TemplateEditor.updateTimestamp();
  }

  /**
   * 删除组件（递归删除子组件）
   */
  public static removeComponent(componentId: string): boolean {
    const component = editorStore.components[componentId];
    if (!component) return false;

    TemplateEditor.saveToHistory();

    // 递归删除所有子组件
    const deleteRecursively = (id: string) => {
      const comp = editorStore.components[id];
      if (!comp) return;

      // 先删除所有子组件
      [...comp.children].forEach((childId) => deleteRecursively(childId));

      // 从父组件中移除
      if (comp.parentId) {
        const parent = editorStore.components[comp.parentId];
        if (parent) {
          const childIndex = parent.children.indexOf(id);
          if (childIndex !== -1) {
            parent.children.splice(childIndex, 1);
            TemplateEditor.updateChildrenIndices(comp.parentId);
          }
        }
      } else {
        // 从根级组件中移除
        const rootIndex = editorStore.rootComponentIds.indexOf(id);
        if (rootIndex !== -1) {
          editorStore.rootComponentIds.splice(rootIndex, 1);
          TemplateEditor.updateRootIndices();
        }
      }

      // 删除组件数据
      delete editorStore.components[id];
    };

    deleteRecursively(componentId);

    // 清除选中状态
    if (editorStore.state.selectedComponentId === componentId) {
      editorStore.state.selectedComponentId = undefined;
    }

    TemplateEditor.updateTimestamp();
    return true;
  }

  /**
   * 更新组件数据
   */
  public static updateComponent(componentId: string, updates: Partial<Pick<ComponentData, "type" | "data">>): boolean {
    const component = editorStore.components[componentId];
    if (!component) return false;

    TemplateEditor.saveToHistory();

    if (updates.data) {
      Object.assign(component.data, updates.data);
    }
    if (updates.type) {
      component.type = updates.type;
    }

    TemplateEditor.updateTimestamp();
    return true;
  }

  /**
   * 移动组件到新位置
   */
  public static moveComponent(componentId: string, newParentId?: string, newIndex?: number): boolean {
    const component = editorStore.components[componentId];
    if (!component) return false;

    // 防止循环引用
    if (newParentId && TemplateEditor.isDescendant(newParentId, componentId)) {
      return false;
    }

    TemplateEditor.saveToHistory();

    // 从原位置移除
    if (component.parentId) {
      const oldParent = editorStore.components[component.parentId];
      if (oldParent) {
        const oldIndex = oldParent.children.indexOf(componentId);
        if (oldIndex !== -1) {
          oldParent.children.splice(oldIndex, 1);
          TemplateEditor.updateChildrenIndices(component.parentId);
        }
      }
    } else {
      const oldIndex = editorStore.rootComponentIds.indexOf(componentId);
      if (oldIndex !== -1) {
        editorStore.rootComponentIds.splice(oldIndex, 1);
        TemplateEditor.updateRootIndices();
      }
    }

    // 移动到新位置
    if (newParentId) {
      component.parentId = newParentId;
      const newParent = editorStore.components[newParentId];
      if (newParent) {
        const insertIndex = newIndex !== undefined ? newIndex : newParent.children.length;
        newParent.children.splice(insertIndex, 0, componentId);
        component.index = insertIndex;
        TemplateEditor.updateChildrenIndices(newParentId);
      }
    } else {
      delete component.parentId;
      const insertIndex = newIndex !== undefined ? newIndex : editorStore.rootComponentIds.length;
      editorStore.rootComponentIds.splice(insertIndex, 0, componentId);
      component.index = insertIndex;
      TemplateEditor.updateRootIndices();
    }

    TemplateEditor.updateTimestamp();
    return true;
  }

  // ========== 查询方法 ==========

  /**
   * 获取组件
   */
  public static getComponent(componentId: string): ComponentData | undefined {
    return editorStore.components[componentId];
  }

  /**
   * 获取子组件列表
   */
  public static getChildren(componentId: string): ComponentData[] {
    const component = editorStore.components[componentId];
    if (!component) return [];
    return component.children.map((id) => editorStore.components[id]).filter(Boolean);
  }

  /**
   * 获取父组件
   */
  public static getParent(componentId: string): ComponentData | undefined {
    const component = editorStore.components[componentId];
    if (!component || !component.parentId) return undefined;
    return editorStore.components[component.parentId];
  }

  /**
   * 获取根级组件列表
   */
  public static getRootComponents(): ComponentData[] {
    return editorStore.rootComponentIds.map((id) => editorStore.components[id]).filter(Boolean);
  }

  /**
   * 检查是否为后代组件
   */
  public static isDescendant(ancestorId: string, descendantId: string): boolean {
    let current = editorStore.components[descendantId];
    while (current && current.parentId) {
      if (current.parentId === ancestorId) return true;
      current = editorStore.components[current.parentId];
    }
    return false;
  }

  // ========== 状态管理 ==========

  /**
   * 选择组件
   */
  public static selectComponent(componentId?: string): void {
    editorStore.state.selectedComponentId = componentId;
  }

  /**
   * 设置拖拽状态
   */
  public static setDragState(dragState: Partial<EditorState["dragState"]>): void {
    Object.assign(editorStore.state.dragState, dragState);
  }

  /**
   * 切换编辑模式
   */
  public static setMode(mode: "edit" | "preview"): void {
    editorStore.state.mode = mode;
  }

  // ========== 历史记录 ==========

  /**
   * 保存当前状态到历史记录
   */
  public static saveToHistory(): void {
    const snapshot: HistorySnapshot = {
      components: JSON.parse(JSON.stringify(editorStore.components)),
      rootComponentIds: [...editorStore.rootComponentIds],
    };

    editorStore.history.past.push(snapshot);
    editorStore.history.future = []; // 清空 future

    // 限制历史记录数量
    if (editorStore.history.past.length > 50) {
      editorStore.history.past.shift();
    }
  }

  /**
   * 撤销操作
   */
  public static undo(): boolean {
    if (editorStore.history.past.length === 0) return false;

    const currentState: HistorySnapshot = {
      components: JSON.parse(JSON.stringify(editorStore.components)),
      rootComponentIds: [...editorStore.rootComponentIds],
    };
    editorStore.history.future.unshift(currentState);

    const previousState = editorStore.history.past.pop()!;
    editorStore.components = previousState.components;
    editorStore.rootComponentIds = previousState.rootComponentIds;

    // 清除可能无效的选中状态
    if (editorStore.state.selectedComponentId && !editorStore.components[editorStore.state.selectedComponentId]) {
      editorStore.state.selectedComponentId = undefined;
    }

    return true;
  }

  /**
   * 重做操作
   */
  public static redo(): boolean {
    if (editorStore.history.future.length === 0) return false;

    const currentState: HistorySnapshot = {
      components: JSON.parse(JSON.stringify(editorStore.components)),
      rootComponentIds: [...editorStore.rootComponentIds],
    };
    editorStore.history.past.push(currentState);

    const nextState = editorStore.history.future.shift()!;
    editorStore.components = nextState.components;
    editorStore.rootComponentIds = nextState.rootComponentIds;

    return true;
  }

  /**
   * 检查是否可以撤销
   */
  public static canUndo(): boolean {
    return editorStore.history.past.length > 0;
  }

  /**
   * 检查是否可以重做
   */
  public static canRedo(): boolean {
    return editorStore.history.future.length > 0;
  }

  // ========== 工具方法 ==========

  /**
   * 更新子组件的索引
   */
  private static updateChildrenIndices(parentId: string): void {
    const parent = editorStore.components[parentId];
    if (!parent) return;

    parent.children.forEach((childId, index) => {
      const child = editorStore.components[childId];
      if (child) {
        child.index = index;
      }
    });
  }

  /**
   * 更新根级组件的索引
   */
  private static updateRootIndices(): void {
    editorStore.rootComponentIds.forEach((componentId, index) => {
      const component = editorStore.components[componentId];
      if (component) {
        component.index = index;
      }
    });
  }

  /**
   * 更新时间戳
   */
  private static updateTimestamp(): void {
    editorStore.meta.updatedAt = new Date().toISOString();
  }

  /**
   * 清空所有数据
   */
  public static clear(): void {
    TemplateEditor.saveToHistory();
    editorStore.components = {};
    editorStore.rootComponentIds = [];
    editorStore.state.selectedComponentId = undefined;
    TemplateEditor.updateTimestamp();
  }

  /**
   * 获取完整的数据快照
   */
  public static getSnapshot() {
    return {
      meta: { ...editorStore.meta },
      components: JSON.parse(JSON.stringify(editorStore.components)),
      rootComponentIds: [...editorStore.rootComponentIds],
    };
  }

  /**
   * 从快照恢复数据
   */
  public static restoreFromSnapshot(snapshot: any): void {
    if (snapshot.meta) {
      Object.assign(editorStore.meta, snapshot.meta);
    }
    editorStore.components = snapshot.components || {};
    editorStore.rootComponentIds = snapshot.rootComponentIds || [];
    editorStore.state.selectedComponentId = undefined;
    editorStore.history.past = [];
    editorStore.history.future = [];
  }
}
