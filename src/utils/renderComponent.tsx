import React from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import ThemeStore from "@/store/ThemeStore";
import { createTheme } from "@mui/material/styles";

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
  return (props: Omit<P, "onClose">) => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    const unmount = () => {
      root.unmount();
      if (container.parentNode) {
        container.parentNode.removeChild(container);
      }
    };

    const componentProps = { ...props, onClose: unmount } as P;

    root.render(
      <ThemeProvider theme={createTheme(ThemeStore)}>
        <Component {...componentProps} />
      </ThemeProvider>
    );

    return unmount;
  };
};
