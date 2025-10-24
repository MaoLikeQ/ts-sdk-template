import { proxy } from 'valtio';
import { ComponentData } from '@/types/component';
import { TemplateMetadata, DocumentSnapshot } from '@/types/store';
import { IdGenerator } from '@/utils/idGenerator';
import { DEFAULT_EMAIL_WIDTH } from '@/utils/constants';

/**
 * 文档Store
 * 负责管理文档数据：组件树、元数据、根组件等
 */
export class DocumentStore {
  /** 模板元数据 */
  meta: TemplateMetadata;

  /** 组件数据集合（扁平化存储，key为组件ID） */
  components: Record<string, ComponentData>;

  /** 根级组件ID列表（按顺序） */
  rootComponentIds: string[];

  /** 根容器配置 */
  rootData: {
    width: number;
  };

  constructor() {
    this.meta = {
      id: IdGenerator.generate(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      version: '1.0.0',
    };
    this.components = {};
    this.rootComponentIds = [];
    this.rootData = {
      width: DEFAULT_EMAIL_WIDTH,
    };
  }

  /**
   * 获取组件
   */
  getComponent(id: string): ComponentData | undefined {
    return this.components[id];
  }

  /**
   * 添加或更新组件
   */
  setComponent(component: ComponentData): void {
    this.components[component.id] = component;
  }

  /**
   * 删除组件
   */
  deleteComponent(id: string): void {
    delete this.components[id];
  }

  /**
   * 检查组件是否存在
   */
  hasComponent(id: string): boolean {
    return id in this.components;
  }

  /**
   * 获取所有组件
   */
  getAllComponents(): ComponentData[] {
    return Object.values(this.components);
  }

  /**
   * 获取根级组件列表
   */
  getRootComponents(): ComponentData[] {
    return this.rootComponentIds
      .map((id) => this.components[id])
      .filter(Boolean);
  }

  /**
   * 获取快照（用于历史记录）
   */
  getSnapshot(): DocumentSnapshot {
    return {
      components: JSON.parse(JSON.stringify(this.components)),
      rootComponentIds: [...this.rootComponentIds],
      timestamp: Date.now(),
    };
  }

  /**
   * 从快照恢复
   */
  restoreSnapshot(snapshot: DocumentSnapshot): void {
    this.components = snapshot.components;
    this.rootComponentIds = snapshot.rootComponentIds;
    this.updateTimestamp();
  }

  /**
   * 更新时间戳
   */
  updateTimestamp(): void {
    this.meta.updatedAt = new Date().toISOString();
  }

  /**
   * 清空所有数据
   */
  clear(): void {
    this.components = {};
    this.rootComponentIds = [];
    this.updateTimestamp();
  }

  /**
   * 获取组件数量
   */
  getComponentCount(): number {
    return Object.keys(this.components).length;
  }
}

/**
 * 创建响应式DocumentStore实例
 */
export function createDocumentStore(): DocumentStore {
  return proxy(new DocumentStore()) as DocumentStore;
}

