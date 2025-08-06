import React from "react";

/**
 * 邮件组件类型定义
 */
export interface EmailComponent {
  name: string;
  icon: string;
  category: string;
  reactEmailComponent: string;
  component: React.ReactElement;
}
