import EmailButton from "./Button";
import { EmailComponent } from "@/types/component";
import { ButtonIcon } from "@/common/mui";
import { ContentComponentType } from "@/types/component";

export const ContentMap = {
  [ContentComponentType.Button]: EmailButton,
};
/**
 * 内容组件列表
 */
const CustomContentList: EmailComponent[] = [
  {
    name: "Button",
    icon: <ButtonIcon />,
    componentType: ContentComponentType.Button,
  },
];

export default CustomContentList;
