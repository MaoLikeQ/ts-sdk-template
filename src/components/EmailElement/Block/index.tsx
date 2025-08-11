import { ButtonIcon } from "@/common/mui";
import { EmailComponent } from "@/components/ControlPanel/types";
import { BlockTypeMap } from "@/types/custom/Content";
import Feedback from "./Feedback";

export const BlockMap = { 
    [BlockTypeMap.Feedback]: Feedback,
} 
/**
 * 内容组件列表
 */
const CustomBlockList: EmailComponent[] = [
    {
        name: "Feedback",
        icon: <ButtonIcon />,
        componentType: BlockTypeMap.Feedback,
    }
];

export default CustomBlockList;