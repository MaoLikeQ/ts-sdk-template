import { Button } from "@react-email/components";

interface EmailButtonProps {
    /** 按钮文本 */
    label?: string;
    /** 跳转链接 */
    href?: string;
    /** 跳转方式 */
    target?: '_blank' | '_self' | '_parent' | '_top';
    /** 按钮宽度 */
    width?: string | number;
    /** 文字颜色 */
    color?: string;
    /** 背景颜色 */
    backgroundColor?: string;
    /** 字体家族 */
    fontFamily?: string;
    /** 字体粗细 */
    fontWeight?: string | number;
    /** 行高 */
    lineHeight?: string | number;
    /** 字间距 */
    letterSpacing?: string | number;
    /** 内边距 */
    padding?: string | number;
    /** 圆角 */
    borderRadius?: string | number;
}
/**
 * 内容组件 - 按钮组件
 */
export default function EmailButton({ 
    label = "按钮",
    href = "https://react.email",
    target = "_blank",
    width = '100%',
    color = 'rgb(255,255,255)',
    backgroundColor = 'rgb(79,70,229)',
    fontFamily = 'system-ui, -apple-system, sans-serif',
    fontWeight = 600,
    lineHeight = 1.5,
    letterSpacing = 'normal',
    padding = 12,
    borderRadius = 8,
}: EmailButtonProps) {
    return <Button
        href={href}
        target={target}
        style={{
            width: typeof width === 'number' ? `${width}px` : width,
            boxSizing: 'border-box',
            padding: typeof padding === 'number' ? `${padding}px` : padding,
            fontWeight,
            borderRadius: typeof borderRadius === 'number' ? `${borderRadius}px` : borderRadius,
            textAlign: 'center',
            backgroundColor,
            color,
            fontFamily,
            lineHeight,
            letterSpacing: typeof letterSpacing === 'number' ? `${letterSpacing}px` : letterSpacing,
            textDecoration: 'none',
            display: 'inline-block',
        }}
    >
        {label}
    </Button>;
}