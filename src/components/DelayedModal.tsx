import React, { useState, useEffect } from "react";
import { renderComponent } from "../utils/renderComponent";

export type DelayedModalProps = {
  message?: string;
  onClose?: () => void;
};

const DelayedModal: React.FC<DelayedModalProps> = ({ message = "Hello from SDK!", onClose }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setShow(false);
    if (onClose) {
      onClose();
    }
  };

  if (!show) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        background: "white",
        padding: "20px",
        border: "1px solid black",
        zIndex: 1000,
      }}>
      <p>{message}</p>
      <button onClick={handleClose}>关闭</button>
    </div>
  );
};

export const showDelayedModal = renderComponent(DelayedModal);

export default DelayedModal;
