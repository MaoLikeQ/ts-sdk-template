// 根级容器组件

import React from "react";
import { useSnapshot } from "valtio";
import { Container } from "@react-email/components";
import { DropZone } from "../DragDrop/DropZone";
import { ComponentRenderer } from "./ComponentRenderer";
import { EmptyState } from "./EmptyState";
import { useDocumentStore, useUIStore, useDocumentService, useHistoryService } from "@/contexts/ServiceContext";

export default function RootContainer() {
  // 使用新的Store Hooks
  const documentStore = useDocumentStore();
  const uiStore = useUIStore();
  const { rootData, rootComponentIds } = useSnapshot(documentStore);
  const { mode } = useSnapshot(uiStore);
  

  // 使用新的Service Hooks
  const documentService = useDocumentService();
  const historyService = useHistoryService();

  const isEditMode = mode === "edit";

  function handleDrop(options: any, index: number) {
    const { component } = options;
    
    if (!component || !component.componentType) {
      console.error("拖拽数据无效:", { options, component });
      return;
    }
    
    try {
      // 使用DocumentService创建和添加组件
      const newComponent = documentService.createComponent(component.componentType);
      documentService.addComponent(newComponent, undefined, index);
      
      // 组件添加成功后保存历史记录
      try {
        historyService.saveSnapshot();
      } catch (historyError) {
        console.warn("历史记录保存失败:", historyError);
      }
    } catch (error) {
      console.error("组件添加失败:", error);
    }
  }

  // 处理点击空白区域取消选中
  // 注意：ComponentRenderer内部会stopPropagation，所以这里收到的点击都是非组件区域
  const handleContainerClick = () => {
    if (isEditMode) {
      uiStore.selectedComponentId = undefined;
      uiStore.hoverComponentId = undefined;
    }
  };

  return (
    <>
      <Container
        style={{
          width: rootData.width,
        }}
        onClick={handleContainerClick}>
        {rootComponentIds.length === 0 ? (
          <>
            {/* 空状态：显示引导UI */}
            <DropZone
              onDrop={(item) => handleDrop(item, 0)}
              index={0}>
              <EmptyState />
            </DropZone>
          </>
        ) : (
          <>
            {/* 有组件：正常渲染组件列表 */}
            {rootComponentIds.map((id, index) => {
              return (
                <React.Fragment key={id}>
                  <DropZone
                    onDrop={(item) => handleDrop(item, index)}
                    index={index}
                    small
                  />
                  <ComponentRenderer id={id} />
                </React.Fragment>
              );
            })}
            <DropZone
              onDrop={(item) => handleDrop(item, rootComponentIds.length)}
              index={rootComponentIds.length}
              small={rootComponentIds.length > 0}
            />
          </>
        )}
      </Container>
    </>
  );
}
