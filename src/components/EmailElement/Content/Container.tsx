import React from "react";
import { Container, Text } from "@react-email/components";

interface EmailContainerProps {
    /** 容器背景颜色 */
    backgroundColor?: string;
    /** 容器内边距 */
    padding?: string;
    /** 容器外边距 */
    margin?: string;
    /** 容器高度 */
    height?: string;
    /** 容器列数 */
    columns?: number;
    /** 容器间距 */
    gap?: string;
    /** 子内容 */
    children?: React.ReactNode;
}

/**
 * 内容组件 - 容器组件
 */
export default function EmailContainer({ 
    backgroundColor = '#fff',
    padding = '20px',
    margin = '0',
    height = 'auto',
    columns = 1,
    gap = '10px',
    children 
}: EmailContainerProps) {
    return (
        <Container 
            style={{ 
                backgroundColor,
                padding,
                margin,
                height,
                minHeight: '80px',
                display: 'flex',
                flexDirection: columns > 1 ? 'row' : 'column',
                gap: gap,
                alignItems: 'center',
                justifyContent: 'center'
            }}
        >
            {/* 确保children内容正确渲染 */}
            {React.Children.count(children) > 0 ? (
                <React.Fragment>
                    {children}
                </React.Fragment>
            ) : (
                <Text style={{ 
                    color: '#666', 
                    fontStyle: 'italic',
                    fontSize: '14px'
                }}>
                    拖拽组件到此容器
                </Text>
            )}
        </Container>
    )
}