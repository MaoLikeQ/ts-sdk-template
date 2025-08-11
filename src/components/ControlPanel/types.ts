import { ComponentType } from "@/types/custom/Content";
import React from "react";

/**
 * 邮件组件接口
 */
export interface EmailComponent {
  /** 组件名称 */
  name: string;
  /** 组件图标 */
  icon: React.ReactNode;
  /** 组件类型 */
  componentType: ComponentType;
}
