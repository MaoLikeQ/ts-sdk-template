/**
 * 组件类型映射
 */
export enum ContentTypeMap {
  Button = "Button",
  Text = "Text",
}
export enum BlockTypeMap {
  Feedback = "Feedback",
}
/** 组件类型 */
export type ComponentType = `${ContentTypeMap}` | `${BlockTypeMap}`;
/** 组件映射 */
export type ComponentTypeMap = {
    [K in ComponentType]?: React.ComponentType<any>;
}