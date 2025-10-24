import { useSnapshot } from "valtio";
import { useDocumentStore, useUIStore } from "@/contexts/ServiceContext";
import ButtonSetting from "./Button";
import { ComponentTypeMap, ContentTypeMap } from "@/types/custom/Content";
import { useState, useEffect, useRef } from "react";

const ComponentSettingMap: ComponentTypeMap = {
  [ContentTypeMap.Button]: ButtonSetting,
};

/**
 * 组件设置
 */
export default function Setting() {
  // 使用新的Store Hooks
  const documentStore = useDocumentStore();
  const uiStore = useUIStore();

  const { components } = useSnapshot(documentStore);
  const { selectedComponentId } = useSnapshot(uiStore);

  const [open, setOpen] = useState(true);
  const currentComponentIdRef = useRef<string | undefined>(undefined);

  // 当组件卸载时，确保设置面板状态为关闭
  useEffect(() => {
    return () => {
      uiStore.isSettingPanelOpen = false;
    };
  }, [uiStore]);

  // 当选中组件发生变化时，重新打开设置面板
  useEffect(() => {
    if (selectedComponentId) {
      // 如果是同一个组件但设置面板已关闭，重新打开
      if (selectedComponentId === currentComponentIdRef.current && !open) {
        setOpen(true);
        uiStore.isSettingPanelOpen = true;
      }
      // 如果是不同的组件，重新打开设置面板
      else if (selectedComponentId !== currentComponentIdRef.current) {
        currentComponentIdRef.current = selectedComponentId;
        setOpen(true);
        uiStore.isSettingPanelOpen = true;
      }
    }
  }, [selectedComponentId, open, uiStore]);

  // 同步本地 open 状态到 uiStore
  useEffect(() => {
    if (open) {
      uiStore.isSettingPanelOpen = true;
    } else {
      uiStore.isSettingPanelOpen = false;
    }
  }, [open, uiStore]);
  console.log("渲染：");
  // 如果没有选中组件或设置面板已关闭，不渲染任何内容
  const shouldShow = selectedComponentId && open;

  const component = shouldShow ? components[selectedComponentId] : null;
  const ComponentSetting = component ? ComponentSettingMap[component.type] : null;
  if (!ComponentSetting) return null;

  // 始终渲染容器，通过样式控制显示隐藏，避免组件重复创建
  return (
    <>
      <ComponentSetting
        open={shouldShow}
        onClose={() => {
          setOpen(false);
          // 关闭设置面板时清除组件选中状态
          uiStore.selectedComponentId = undefined;
          uiStore.isSettingPanelOpen = false;
        }}
        componentId={selectedComponentId}
      />
    </>
  );
}
