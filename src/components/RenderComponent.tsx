import React from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../theme";
import { generateUniqueId } from "@/utils";

interface ComponentProps {
  onClose?: () => void;
  [key: string]: any;
}

/**
 * 渲染组件
 * @param Component 组件
 * @returns 卸载函数
 */
export const renderComponent = <P extends ComponentProps>(Component: React.ComponentType<P>) => {
  // 创建容器
  const container = document.createElement("div");
  document.body.appendChild(container);
  container.id = generateUniqueId();

  const root = createRoot(container);
  const unmount = () => {
    root.unmount();
    if (container.parentNode) {
      container.parentNode.removeChild(container);
    }
  };
  const componentProps = { onClose: unmount } as P;
  root.render(
    <ThemeProvider theme={theme}>
      <Component {...componentProps} />
    </ThemeProvider>
  );
  return { unmount };
};
