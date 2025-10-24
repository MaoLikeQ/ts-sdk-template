// 根级容器组件

import React from "react";
import { useSnapshot } from "valtio";
import { Container } from "@react-email/components";
import { DropZone } from "../DragDrop/DropZone";
import { ComponentRenderer } from "./ComponentRenderer";
import { pretty, render } from "@react-email/render";
import {
  useDocumentStore,
  useUIStore,
  useDocumentService,
  useHistoryService,
} from "@/contexts/ServiceContext";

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

  async function handleDrop(options: any, index: number) {
    const { component } = options;
    
    // 保存历史记录
    historyService.saveSnapshot();
    
    // 使用DocumentService创建和添加组件
    const newComponent = documentService.createComponent(component.componentType);
    documentService.addComponent(newComponent, undefined, index);
    
    const html = await pretty(await render(<RootContainer />));
    console.log(html);
  }

  // 处理点击空白区域取消选中
  const handleContainerClick = (e: React.MouseEvent) => {
    if (isEditMode && e.target === e.currentTarget) {
      uiStore.deselectComponent();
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
            <DropZone
              onDrop={(item) => handleDrop(item, 0)}
              index={0}
            />
          </>
        ) : (
          <>
            {rootComponentIds.map((id, index) => {
              return (
                <React.Fragment key={id}>
                  <DropZone
                    onDrop={(item) => handleDrop(item, index)}
                    index={index}
                    small
                  />
                  <ComponentRenderer
                    id={id}
                  />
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
