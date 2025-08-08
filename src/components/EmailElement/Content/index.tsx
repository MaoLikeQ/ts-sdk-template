import React from "react";
import EmailButton from "./Button";
import { EmailComponent } from "../../ControlPanel/types";
import { ButtonIcon } from "@/common/mui";

/**
 * 内容组件列表
 */
const CustomContentList: EmailComponent[] = [
    {
        name: "Button",
        icon: <ButtonIcon />,
        category: "内容",
        componentType: "Button",
        component: EmailButton,
        defaultProps: {
            label: "点击按钮"
        },
        propsConfig: [
            {
                key: "label",
                label: "按钮文本",
                type: "text",
                defaultValue: "点击按钮"
            }
        ]
    }
];

export default CustomContentList;