export { default as CustomContentList } from "./Content/index";
export { default as CustomBlockList } from "./Block/index";
export { default as CustomPopupList } from "./Popup/index";
import { ComponentTypeMap } from "@/types/custom/Content";
import { ContentMap } from "./Content/index";
import { BlockMap } from "./Block/index";
/**
 * 组件映射
 */
const ComponentMap: ComponentTypeMap = {
  ...ContentMap,
  ...BlockMap,
};
export default ComponentMap;
