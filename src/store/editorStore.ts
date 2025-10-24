import { ComponentData, EditorState, TemplateMetadata } from "@/types/store/EditorStore";
import { v4 } from "uuid";
import { proxy } from "valtio";
type Mode = "edit" | "preview";
/** 编辑存储 */
const editorStore = proxy({
  /** 模板元数据 */
  meta: {
    id: v4(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    version: "1.0.0",
  } as TemplateMetadata,
  /** 组件数据集合（扁平化存储） */
  components: {} as Record<string, ComponentData>,
  /** 根级组件ID列表 */
  rootComponentIds: [] as string[],
  /** 根级组件数据 */
  rootData: {
    width: 600,
  } as Record<string, any>,
  /** 编辑器当前状态 */
  state: {
    selectedComponentId: undefined,
    dragState: {
      isDragging: false,
      sourceId: undefined,
      targetParentId: undefined,
      targetIndex: undefined,
    },
    mode: "edit" as Mode,
    isSettingPanelOpen: false,
  } as EditorState,
  /** 历史记录栈 */
  history: {
    past: [] as Array<{
      components: Record<string, ComponentData>;
      rootComponentIds: string[];
    }>,
    future: [] as Array<{
      components: Record<string, ComponentData>;
      rootComponentIds: string[];
    }>,
  },
});

export default editorStore;
