import { ComponentData } from "@/types/component";
import { ComponentType, PropsOfComponent, defaultComponentProps } from "@/types/component";
import type { IDocumentStore } from "@/store/DocumentStore";
import { IdGenerator } from "@/utils/idGenerator";

/**
 * 文档服务
 * 负责文档操作的业务逻辑：组件的增删改查、移动等
 * 替代原有的TemplateEditor静态类
 */
export class DocumentService {
  constructor(private documentStore: IDocumentStore) {}

  /**
   * 创建组件
   */
  createComponent<T extends ComponentType>(type: T, props?: Partial<PropsOfComponent<T>>): ComponentData<T> {
    const defaultProps = defaultComponentProps[type];
    const componentData: ComponentData<T> = {
      id: IdGenerator.generate(),
      type,
      data: { ...defaultProps, ...props } as PropsOfComponent<T>,
      children: [],
      index: 0,
    };
    return componentData;
  }

  /**
   * 添加组件到文档
   */
  addComponent(component: ComponentData, parentId?: string, index?: number): boolean {
    try {
      // 设置组件的父子关系
      if (parentId) {
        component.parentId = parentId;
        const parent = this.documentStore.components[parentId];

        if (!parent) {
          console.error(`Parent component ${parentId} not found`);
          return false;
        }

        const insertIndex = index !== undefined ? index : parent.children.length;
        parent.children.splice(insertIndex, 0, component.id);
        component.index = insertIndex;

        // 更新后续兄弟组件的索引
        this.updateChildrenIndices(parentId);
      } else {
        // 添加到根级
        delete component.parentId;
        const insertIndex = index !== undefined ? index : this.documentStore.rootComponentIds.length;
        this.documentStore.rootComponentIds.splice(insertIndex, 0, component.id);
        component.index = insertIndex;

        // 更新后续根级组件的索引
        this.updateRootIndices();
      }

      // 存储组件
      this.documentStore.components[component.id] = component;
      this.documentStore.meta.updatedAt = new Date().toISOString();

      return true;
    } catch (error) {
      console.error("Error adding component:", error);
      return false;
    }
  }

  /**
   * 删除组件（递归删除子组件）
   */
  removeComponent(componentId: string): boolean {
    const component = this.documentStore.components[componentId];
    if (!component) return false;

    try {
      // 递归删除所有子组件
      this.deleteRecursively(componentId);

      this.documentStore.meta.updatedAt = new Date().toISOString();
      return true;
    } catch (error) {
      console.error("Error removing component:", error);
      return false;
    }
  }

  /**
   * 更新组件数据
   */
  updateComponent<T extends ComponentType>(componentId: string, updates: Partial<{ type: T; data: Partial<PropsOfComponent<T>> }>): boolean {
    const component = this.documentStore.components[componentId];
    if (!component) return false;

    try {
      if (updates.data) {
        Object.assign(component.data, updates.data);
      }
      if (updates.type) {
        component.type = updates.type;
      }

      this.documentStore.meta.updatedAt = new Date().toISOString();
      return true;
    } catch (error) {
      console.error("Error updating component:", error);
      return false;
    }
  }

  /**
   * 移动组件到新位置
   */
  moveComponent(componentId: string, newParentId?: string, newIndex?: number): boolean {
    const component = this.documentStore.components[componentId];
    if (!component) return false;

    // 防止循环引用
    if (newParentId && this.isDescendant(newParentId, componentId)) {
      console.error("Cannot move component: circular reference detected");
      return false;
    }

    try {
      // 从原位置移除
      this.removeFromParent(component);

      // 移动到新位置
      this.addToParent(component, newParentId, newIndex);

      this.documentStore.meta.updatedAt = new Date().toISOString();
      return true;
    } catch (error) {
      console.error("Error moving component:", error);
      return false;
    }
  }

  /**
   * 获取组件
   */
  getComponent(componentId: string): ComponentData | undefined {
    return this.documentStore.components[componentId];
  }

  /**
   * 获取子组件列表
   */
  getChildren(componentId: string): ComponentData[] {
    const component = this.documentStore.components[componentId];
    if (!component) return [];

    return component.children.map((id) => this.documentStore.components[id]).filter((c): c is ComponentData => c !== undefined);
  }

  /**
   * 获取父组件
   */
  getParent(componentId: string): ComponentData | undefined {
    const component = this.documentStore.components[componentId];
    if (!component || !component.parentId) return undefined;
    return this.documentStore.components[component.parentId];
  }

  /**
   * 获取根级组件列表
   */
  getRootComponents(): ComponentData[] {
    return this.documentStore.rootComponentIds.map((id) => this.documentStore.components[id]).filter(Boolean);
  }

  /**
   * 检查是否为后代组件
   */
  isDescendant(ancestorId: string, descendantId: string): boolean {
    let current = this.documentStore.components[descendantId];
    while (current && current.parentId) {
      if (current.parentId === ancestorId) return true;
      current = this.documentStore.components[current.parentId];
    }
    return false;
  }

  /**
   * 清空所有数据
   */
  clear(): void {
    this.documentStore.components = {};
    this.documentStore.rootComponentIds = [];
    this.documentStore.meta.updatedAt = new Date().toISOString();
  }

  /**
   * 获取完整的数据快照
   */
  getSnapshot() {
    return {
      components: JSON.parse(JSON.stringify(this.documentStore.components)),
      rootComponentIds: [...this.documentStore.rootComponentIds],
      timestamp: Date.now(),
    };
  }

  /**
   * 从快照恢复数据
   */
  restoreFromSnapshot(snapshot: any): void {
    this.documentStore.components = snapshot.components;
    this.documentStore.rootComponentIds = snapshot.rootComponentIds;
    this.documentStore.meta.updatedAt = new Date().toISOString();
  }

  // ========== 私有辅助方法 ==========

  /**
   * 递归删除组件
   */
  private deleteRecursively(id: string): void {
    const component = this.documentStore.components[id];
    if (!component) return;

    // 先删除所有子组件
    [...component.children].forEach((childId) => this.deleteRecursively(childId));

    // 从父组件中移除
    this.removeFromParent(component);

    // 删除组件数据
    delete this.documentStore.components[id];
  }

  /**
   * 从父组件中移除
   */
  private removeFromParent(component: ComponentData): void {
    if (component.parentId) {
      const parent = this.documentStore.components[component.parentId];
      if (parent) {
        const childIndex = parent.children.indexOf(component.id);
        if (childIndex !== -1) {
          parent.children.splice(childIndex, 1);
          this.updateChildrenIndices(component.parentId);
        }
      }
    } else {
      // 从根级组件中移除
      const rootIndex = this.documentStore.rootComponentIds.indexOf(component.id);
      if (rootIndex !== -1) {
        this.documentStore.rootComponentIds.splice(rootIndex, 1);
        this.updateRootIndices();
      }
    }
  }

  /**
   * 添加到父组件
   */
  private addToParent(component: ComponentData, parentId?: string, index?: number): void {
    if (parentId) {
      component.parentId = parentId;
      const parent = this.documentStore.components[parentId];
      if (parent) {
        const insertIndex = index !== undefined ? index : parent.children.length;
        parent.children.splice(insertIndex, 0, component.id);
        component.index = insertIndex;
        this.updateChildrenIndices(parentId);
      }
    } else {
      delete component.parentId;
      const insertIndex = index !== undefined ? index : this.documentStore.rootComponentIds.length;
      this.documentStore.rootComponentIds.splice(insertIndex, 0, component.id);
      component.index = insertIndex;
      this.updateRootIndices();
    }
  }

  /**
   * 更新子组件的索引
   */
  private updateChildrenIndices(parentId: string): void {
    const parent = this.documentStore.components[parentId];
    if (!parent) return;

    parent.children.forEach((childId, index) => {
      const child = this.documentStore.components[childId];
      if (child) {
        child.index = index;
      }
    });
  }

  /**
   * 更新根级组件的索引
   */
  private updateRootIndices(): void {
    this.documentStore.rootComponentIds.forEach((componentId, index) => {
      const component = this.documentStore.components[componentId];
      if (component) {
        component.index = index;
      }
    });
  }
}
