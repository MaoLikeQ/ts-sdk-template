import { Button } from "@react-email/components";

interface EmailButtonProps {
    /** 按钮文本 */
    label: string;
}
/**
 * 内容组件 - 按钮组件
 */
export default function EmailButton({ label }: EmailButtonProps) {
    return <Button
        href="https://react.email"
        style={{
            width: '100%',
            boxSizing: 'border-box',
            padding: 12,
            fontWeight: 600,
            borderRadius: 8,
            textAlign: 'center',
            backgroundColor: 'rgb(79,70,229)',
            color: 'rgb(255,255,255)',
        }}
    >
        {label}
    </Button>;
}