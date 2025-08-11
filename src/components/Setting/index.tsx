import { useSnapshot } from "valtio";
import editorStore from "@/store/editorStore";
import ButtonSetting from "./ButtonSetting";
import { ComponentTypeMap, ContentTypeMap } from "@/types/custom/Content";
import { useState, useEffect, useRef } from "react";
const ComponentSettingMap: ComponentTypeMap = {
  [ContentTypeMap.Button]: ButtonSetting,
};

/**
 * 组件设置
 */
export default function Setting() {
  const { state, components } = useSnapshot(editorStore);
  const [open, setOpen] = useState(true);
  const currentComponentIdRef = useRef<string | undefined>(undefined);
  
  const { selectedComponentId } = state;
  
  // 当设置面板打开/关闭时更新store状态
  useEffect(() => {
    editorStore.state.isSettingPanelOpen = open && !!selectedComponentId;
  }, [open, selectedComponentId]);
  
  // 当组件卸载时，确保设置面板状态为关闭
  useEffect(() => {
    return () => {
      editorStore.state.isSettingPanelOpen = false;
    };
  }, []);
  
  // 当选中组件发生变化时，重新打开设置面板
  useEffect(() => {
    if (selectedComponentId && selectedComponentId !== currentComponentIdRef.current) {
      currentComponentIdRef.current = selectedComponentId;
      setOpen(true);
    }
  }, [selectedComponentId]);
  
  // 如果没有选中组件或设置面板已关闭，不渲染任何内容
  if (!selectedComponentId || !open) {
    return null;
  }
  
  const component = components[selectedComponentId];
  if (!component) {
    return null;
  }
  
  const ComponentSetting = ComponentSettingMap[component.type];
  if (!ComponentSetting) {
    return null;
  }
  
  return (
    <ComponentSetting 
      key={`setting-${selectedComponentId}`}
      open={true} 
      onClose={() => setOpen(false)} 
      componentId={selectedComponentId} 
    />
  );
}
