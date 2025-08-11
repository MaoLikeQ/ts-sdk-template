// 根级容器组件

import { useSnapshot } from "valtio";
import editorStore from "@/store/editorStore";
import { Container } from "@react-email/components";
import { DropZone } from "../DragDrop/DropZone";
import { ComponentRenderer } from "./ComponentRenderer";
import { TemplateEditor } from "@/core/TemplateEditor";
import { pretty, render } from "@react-email/render";

export default function RootContainer() {
  const { rootData, rootComponentIds, state } = useSnapshot(editorStore);
  const isEditMode = state.mode === "edit";
  
  async function handleDrop(options: any) {
    const { component } = options;
    const conmponent = TemplateEditor.createComponent(component.componentType);
    TemplateEditor.addComponent(conmponent);
    const html = await pretty(await render(<RootContainer />));
    console.log(html);
  }
  
  // 处理点击空白区域取消选中
  const handleContainerClick = (e: React.MouseEvent) => {
    if (isEditMode && e.target === e.currentTarget) {
      editorStore.state.selectedComponentId = undefined;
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
              onDrop={handleDrop}
              index={0}
            />
          </>
        ) : (
          <>
            {rootComponentIds.map((id) => {
              return (
                <ComponentRenderer
                  key={id}
                  id={id}
                />
              );
            })}
          </>
        )}
      </Container>
    </>
  );
}
