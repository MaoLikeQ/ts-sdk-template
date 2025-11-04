import { renderComponent } from "@/components/RenderComponent";
import DelayedModal from "@/components/DelayedModal";
import useUserStore from "./store/useUserStore";
console.log(useUserStore.name);
useUserStore.name = "John";
console.log('name:',useUserStore.name);

renderComponent(DelayedModal);
