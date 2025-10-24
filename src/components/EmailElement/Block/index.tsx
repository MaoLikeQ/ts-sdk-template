import { ButtonIcon } from "@/common/mui";
import { EmailComponent } from "@/types/component";
import { LayoutComponentType } from "@/types/component";
import Feedback from "./Feedback";

export const BlockMap = {
  [LayoutComponentType.Feedback]: Feedback,
};
/**
 * 内容组件列表
 */
const CustomBlockList: EmailComponent[] = [
  {
    name: "Feedback",
    icon: <ButtonIcon />,
    componentType: LayoutComponentType.Feedback,
  },
];

export default CustomBlockList;
