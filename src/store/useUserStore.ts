import { proxy } from "valtio";
import { LocalStorageStrategy, persist } from "valtio-persist";

/**
 * 用户 Store
 */
const useUserStore = proxy({
  name: "",
  age: 0,
});
export default useUserStore;

/**
 * 初始化持久化
 * - 自动保存到 localStorage
 */
persist(useUserStore, "userStore", {
  storageStrategy: new LocalStorageStrategy(),
  debounceTime: 200, // 防抖延迟，避免频繁写入
});
