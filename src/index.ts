import { showDelayedModal } from "./components/DelayedModal";

setTimeout(() => {
  showDelayedModal({ message: "Hello from SDK!" });
}, 3000);
