import { EmailComponent } from "@/components/ControlPanel/types";

/**
 * 拖拽项目类型常量
 */
export const DragItemType = {
  EMAIL_COMPONENT: "EMAIL_COMPONENT",
  COMPONENT_INSTANCE: "COMPONENT_INSTANCE",
} as const;

export type DragItemType = (typeof DragItemType)[keyof typeof DragItemType];

/**
 * 被拖拽的邮件组件（精简数据传递）
 */
export interface DraggedEmailComponent {
  type: "EMAIL_COMPONENT";
  component: EmailComponent;
  // 移除了 id 字段，由目标处生成
}
