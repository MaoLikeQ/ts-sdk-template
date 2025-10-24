import { proxy } from "valtio";
import type { ComponentData } from "@/types/component";
import type { TemplateMetadata } from "@/types/store";
import { IdGenerator } from "@/utils/IdGenerator";
import { DEFAULT_EMAIL_WIDTH } from "@/utils/Constants";

/**
 * 文档Store接口
 * 负责管理文档数据：组件树、元数据、根组件等
 */
export interface IDocumentStore {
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
}

/**
 * 文档Store实例（全局单例）
 */
const DocumentStore: IDocumentStore = proxy({
  meta: {
    id: IdGenerator.generate(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: "1.0.0",
  },
  components: {},
  rootComponentIds: [],
  rootData: {
    width: DEFAULT_EMAIL_WIDTH,
  },
});

export default DocumentStore;
