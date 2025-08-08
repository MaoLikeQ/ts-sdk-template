import React from "react";
import { Row, Column } from "@react-email/components";
/** 自定义 布局 */
interface EmailRowLayoutProps {
    /** 列的占比配置，数组长度决定列数，值为占比权重 */
    columns?: number[];
    /** 最小高度 */
    minHeight?: number;
    /** 背景色 */
    backgroundColor?: string;
    /** 子内容 */
    children?: React.ReactNode[];
}

export default function EmailRowLayout({ 
    columns = [1], 
    minHeight = 80, 
    backgroundColor = 'rgb(251,146,60,0.6)',
    children = []
}: EmailRowLayoutProps) {
    // 计算总权重
    const totalWeight = columns.reduce((sum, weight) => sum + weight, 0);
    
    // 最多支持4列
    const validColumns = columns.slice(0, 4);
    
    return (
        <Row>
            {validColumns.map((weight, index) => {
                const widthPercentage = (weight / totalWeight * 100).toFixed(6);
                return (
                    <Column  
                        key={index}
                        align="center" 
                        style={{ 
                            width: `${widthPercentage}%`, 
                            minHeight, 
                            backgroundColor: `${backgroundColor}${index * 0.1}` // 每列稍微不同的透明度
                        }}
                    >
                        {children[index] || null}
                    </Column>
                );
            })}
        </Row>
    )
}