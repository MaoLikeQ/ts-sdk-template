import EmailButton from "./Button";
import { EmailComponent } from "../../ControlPanel/types";
import { ButtonIcon } from "@/common/mui";
import {  ContentTypeMap } from "@/types/custom/Content";

export const ContentMap={ 
    [ContentTypeMap.Button]: EmailButton,
} 
/**
 * 内容组件列表
 */
const CustomContentList: EmailComponent[] = [
    {
        name: "Button",
        icon: <ButtonIcon />,
        componentType: ContentTypeMap.Button,
    }
];

export default CustomContentList;